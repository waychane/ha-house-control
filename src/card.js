import { createWorld } from '../vendor/house-control/web/src/three/world.js';
import { createFloorPlanScene } from './renderer/scene.js';
import { prepare, readLamp, command, makeStore, visibleLamps } from './lighting.js';
import { interior } from './interior.js';
import { glyph } from './icons.js';
import './editor/card-editor.js';
import css from './card.css';

const studioNames = {
  'main.ceiling': ['主灯', 'Pendant'], 'main.bed': ['床头灯', 'Bedside'],
  'main.desk': ['书桌灯', 'Desk'], 'main.shelf': ['书架灯带', 'Shelf'],
  'bath.ceiling': ['浴室灯', 'Bathroom'], 'hall.ceiling': ['玄关灯', 'Hall'],
};

class HouseControl extends HTMLElement {
  static getStubConfig() { return { bindings: {} }; }
  static getConfigElement() { return document.createElement('ha-house-control-editor'); }

  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
  }

  getCardSize() { return 12; }

  setConfig(config) {
    this.rawConfig = config;
    const prepared = prepare(config);
    this._unsubscribePlanEvents();
    this.stop();
    this.plan = prepared;
    this.titleText = config.title;
    this.configLanguage = config.language;
    this.themeName = config.theme || (prepared.isV1 ? prepared.model.v1.theme : 'night');
    this.lowQuality = Boolean(config.low_quality);
    this.viewMode = config.view_mode || 'isometric';
    this.showDraft = Boolean(config.show_draft);
    this.planId = config.plan_id || null;
    this.loadedPlanId = null;
    this.loadedPlanSource = null;
    this.store = makeStore(prepared);
    if (this.isConnected) this.start();
    if (this.planId && this.home) {
      this._loadPlanFromHA(this.planId);
      this._subscribePlanEvents();
    }
  }

  set hass(hass) {
    const connChanged = this.home?.connection !== hass?.connection;
    this.home = hass;
    if (this.planId && hass?.callWS) {
      if (this.loadedPlanId !== this.planId) {
        this._loadPlanFromHA(this.planId);
      }
      if (!this._planEventUnsub || connChanged) {
        this._unsubscribePlanEvents();
        this._subscribePlanEvents();
      }
    }
    if (!this.tiles) return;
    if (this.chinese !== this.useChinese()) {
      this.stop();
      this.start();
    } else this.sync();
  }

  async _loadPlanFromHA(planId) {
    const hass = this.home;
    if (!planId || !hass?.callWS) return;
    this.loadedPlanId = planId;
    const fetchTarget = async (target) => hass.callWS({ type: 'house_control/plans/get', plan_id: planId, target });
    try {
      let res = null;
      if (this.showDraft) {
        res = await fetchTarget('auto');
      } else {
        try {
          res = await fetchTarget('published');
        } catch {
          res = await fetchTarget('auto');
        }
      }
      if (res?.plan && this.planId === planId) {
        this.loadedPlanSource = res.source || 'published';
        const merged = { ...this.rawConfig, plan: res.plan, bindings: res.bindings || this.rawConfig.bindings || {} };
        const prepared = prepare(merged);
        this.stop();
        this.plan = prepared;
        this.themeName = this.rawConfig.theme || prepared.model.v1?.theme || 'natural';
        this.store = makeStore(prepared);
        if (this.isConnected) this.start();
      }
    } catch {
      /* Keep fallback plan if integration not installed or plan missing */
    }
  }

  _subscribePlanEvents() {
    if (!this.planId || !this.home?.connection?.subscribeEvents) return;
    const token = {};
    this._planSubToken = token;
    this.home.connection.subscribeEvents((ev) => {
      const data = ev?.data || {};
      if (data.plan_id && data.plan_id !== this.planId) return;
      const action = data.action || 'updated';
      if (this.showDraft || this.loadedPlanSource === 'draft' || ['published', 'bindings_saved', 'updated'].includes(action)) {
        this._loadPlanFromHA(this.planId);
      }
    }, 'house_control_plan_updated').then((unsub) => {
      if (this._planSubToken === token) this._planEventUnsub = unsub;
      else unsub?.();
    }).catch(() => { /* Ignore if event bus unavailable */ });
  }

  _unsubscribePlanEvents() {
    this._planSubToken = null;
    try { this._planEventUnsub?.(); } catch { /* ignore */ }
    this._planEventUnsub = null;
  }

  connectedCallback() {
    if (this.plan && !this.tiles) this.start();
    if (this.planId && this.home && !this._planEventUnsub) this._subscribePlanEvents();
  }

  disconnectedCallback() {
    this._unsubscribePlanEvents();
    this.stop();
  }

  stop() {
    this.observer?.disconnect();
    this.visibility?.disconnect();
    this.world?.dispose();
    this.v1Unsub?.();
    this.world = this.v1Unsub = this.tiles = null;
    this.shadowRoot.replaceChildren();
  }

  useChinese() {
    return /^zh/i.test(this.configLanguage || this.home?.language || navigator.language);
  }

  start() {
    const { model, links, builtin, demo, isV1 } = this.plan;
    const root = this.shadowRoot;
    this.chinese = this.useChinese();
    const tr = this.tr = (zh, en) => this.chinese ? zh : en;
    root.innerHTML = `<style></style><ha-card>
      <div class="layout">
        <section class="scene">
          <header>
            <div class="name"><h2></h2><small class="status"></small></div>
            <div class="summary"></div>
            <div class="actions">
              <select hidden></select>
              <button class="edit" type="button" hidden></button>
              <button class="reset" type="button"></button>
              <button class="expand" type="button"></button>
            </div>
          </header>
          <div class="stage"><canvas></canvas></div>
        </section>
        <section class="lighting">
          <nav class="rooms"></nav>
          <div class="controls"></div>
          <p class="message" role="status" hidden></p>
        </section>
      </div>
    </ha-card>`;
    const find = selector => root.querySelector(selector);
    find('style').textContent = css;
    find('h2').textContent = this.titleText || (builtin ? tr('我的公寓', 'Studio') : model.name);
    this.hint = find('.status');
    this.message = find('.message');
    const edit = this.editBtn = find('.edit');
    const reset = find('.reset');
    const expand = find('.expand');
    const label = (node, key, text) => {
      node.innerHTML = glyph(key);
      node.setAttribute('aria-label', text);
      node.title = text;
    };
    label(edit, 'edit', tr('编辑此户型', 'Edit floor plan'));
    edit.onclick = () => {
      if (!this.planId) return;
      const url = `/house-control?plan_id=${encodeURIComponent(this.planId)}&mode=edit`;
      window.history.pushState(null, '', url);
      window.dispatchEvent(new Event('location-changed'));
    };
    this._syncEditButton();
    label(reset, 'reset', tr('重置视角', 'Reset view'));
    reset.onclick = () => { this.selectRoom(null); this.world?.resetView(); };
    const enlarge = active => {
      find('.layout').classList.toggle('expanded', active);
      expand.setAttribute('aria-pressed', String(active));
      if (active) label(expand, 'collapse', tr('显示灯光控制', 'Show controls'));
      else label(expand, 'expand', tr('放大户型', 'Expand model'));
    };
    enlarge(false);
    expand.onclick = () => enlarge(expand.getAttribute('aria-pressed') !== 'true');
    find('.layout').onkeydown = event => { if (event.key === 'Escape') enlarge(false); };
    const levels = find('select');
    levels.hidden = model.levels.length < 2;
    levels.setAttribute('aria-label', tr('楼层', 'Floor'));
    for (const level of model.levels) levels.add(new Option(level.name || level.id, level.id));
    levels.onchange = () => {
      this.selectRoom(null);
      if (isV1) this.world?.setFloor(levels.value);
      else this.world?.setLevel(levels.value);
      this.updateRooms(levels.value);
    };
    this.tiles = new Map();
    this.roomButtons = new Map();
    this.level = model.levels[0].id;
    this.showHover = id => {
      this.tiles.get(this.hovered)?.tile.classList.remove('hovered');
      this.hovered = id;
      this.tiles.get(id)?.tile.classList.add('hovered');
    };
    for (const lamp of model.lights) {
      if (!demo && !links.has(lamp.id)) continue;
      const name = builtin && studioNames[lamp.id] ? tr(...studioNames[lamp.id]) : lamp.name;
      const tile = document.createElement('div');
      tile.className = 'tile';
      const icon = builtin && lamp.id === 'main.desk' ? 'desk' : lamp.type;
      tile.innerHTML = `<button type="button">
        <span class="top"><span class="icon">${glyph(icon)}</span><span class="switch" aria-hidden="true"></span></span>
        <span class="label"><b></b><small></small></span>
      </button><input type="range" min="1" max="100" hidden>`;
      const button = tile.querySelector('button');
      const input = tile.querySelector('input');
      tile.querySelector('b').textContent = name;
      button.title = name;
      input.setAttribute('aria-label', name + tr('亮度', ' brightness'));
      const info = tile.querySelector('small');
      input.oninput = () => {
        info.textContent = input.value + '%';
        input.style.setProperty('--value', input.value + '%');
      };
      input.onchange = () => this.send(lamp.id, input.valueAsNumber);
      button.onclick = () => this.send(lamp.id);
      tile.onpointerenter = event => { if (event.pointerType !== 'touch') this.highlight(lamp.id, 1); };
      tile.onpointerleave = () => this.highlight(lamp.id, 0);
      this.tiles.set(lamp.id, { tile, button, input, info, name, lamp });
      find('.controls').append(tile);
    }
    this.updateRooms(this.level);
    this.sync();
    const canvas = find('canvas');
    canvas.setAttribute('aria-label', tr('三维户型', '3D floor plan'));
    try {
      if (isV1) {
        canvas.style.mixBlendMode = 'normal';
        canvas.style.maskImage = 'none';
        const scene = createFloorPlanScene(canvas, model.v1, {
          theme: this.themeName || 'natural',
          lowQuality: this.lowQuality,
          viewMode: this.viewMode,
          onPick: t => {
            if (t?.kind === 'room') this.selectRoom(t.id);
            else if (!t) this.selectRoom(null);
          },
          onLightToggle: id => this.send(id),
          onFloorChange: id => { levels.value = id; },
        });
        for (const [id, st] of Object.entries(this.store.state.lights)) scene.setLightState(id, st);
        this.v1Unsub = this.store.on(({ id }) => {
          if (id && this.store.state.lights[id]) scene.setLightState(id, this.store.state.lights[id]);
        });
        this.world = {
          focus: target => scene.focusRoom(target?.kind === 'room' ? target.id : null),
          resetView: () => scene.resetView(),
          setFloor: id => scene.setFloor(id),
          dispose: () => scene.dispose(),
        };
      } else {
        this.world = createWorld(canvas, model, this.store, {
          background: '#000000', style: interior(builtin),
          onPick: t => {
            if (t?.kind === 'light') this.send(t.id);
            else this.selectRoom(t?.id ?? null);
          },
          onHover: t => {
            this.showHover(t?.id);
            canvas.title = this.tiles.get(t?.id)?.name ?? '';
          },
          onLevel: id => { levels.value = id; },
        });
        this.world.setInsets(3, 8);
        this.observer = new ResizeObserver(() => this.world?.resize());
        this.observer.observe(canvas);
        this.visibility = new IntersectionObserver(([entry]) => this.world?.setRunning(entry.isIntersecting));
        this.visibility.observe(canvas);
        if (!matchMedia('(prefers-reduced-motion: reduce)').matches) this.world.intro();
      }
    } catch (error) {
      console.warn('House Control: renderer unavailable', error);
      find('.stage').hidden = reset.hidden = expand.hidden = true;
      find('.layout').classList.add('flat');
      this.notice(tr('无法显示三维户型，请检查 WebGL 2 支持。', '3D view unavailable. Check WebGL 2 support.'));
    }
  }

  highlight(id, value) {
    const lamp = this.world?.lights?.get(id);
    if (!lamp || lamp.hoverGoal === value) return;
    lamp.hoverGoal = value;
    this.store.update(id, {});
  }

  updateRooms(level) {
    this.level = level;
    const nav = this.shadowRoot.querySelector('.rooms');
    nav.replaceChildren();
    nav.setAttribute('aria-label', this.tr('选择房间', 'Select a room'));
    this.roomButtons.clear();
    const roomNames = { main: ['起居室', 'Studio'], bath: ['浴室', 'Bath'], hall: ['玄关', 'Hall'] };
    const rooms = this.plan.model.rooms.filter(room => room.level === level &&
      [...this.tiles.values()].some(({ lamp }) => lamp.room === room.id));
    const add = (id, icon, name) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.innerHTML = glyph(icon);
      button.append(document.createTextNode(name));
      button.onclick = () => this.selectRoom(id);
      this.roomButtons.set(id, button);
      nav.append(button);
    };
    add(null, 'home', this.tr('全部', 'All'));
    for (const room of rooms) {
      const demo = this.plan.builtin;
      add(room.id, demo ? room.id : 'room', demo ? this.tr(...roomNames[room.id]) : room.name);
    }
    nav.hidden = rooms.length < 2;
    this.selectRoom(null);
  }

  selectRoom(id) {
    this.world?.focus(id ? { kind: 'room', id } : null);
    if (!this.roomButtons.has(id)) id = null;
    for (const [key, button] of this.roomButtons) {
      button.setAttribute('aria-pressed', String(key === id));
    }
    const visible = new Set(visibleLamps(this.plan, this.level, id).map(lamp => lamp.id));
    for (const { lamp, tile } of this.tiles.values()) {
      tile.hidden = !visible.has(lamp.id);
    }
    this.summary();
  }

  summary() {
    const visible = [...this.tiles].filter(([, t]) => !t.tile.hidden);
    const lamps = visible.map(([id]) => this.store.state.lights[id]);
    const active = lamps.filter(lamp => lamp.on).length;
    const el = this.shadowRoot.querySelector('.summary');
    this.shadowRoot.querySelector('.controls').classList.toggle('single', visible.length === 1);
    if (!visible.length) el.textContent = this.tr('此楼层没有灯具', 'No lights on this floor');
    else if (lamps.every(lamp => !lamp.available)) el.textContent = this.tr('灯具不可用', 'Lights unavailable');
    else if (!active) el.textContent = this.tr('未开灯', 'No lights on');
    else el.textContent = this.tr(active + ' 盏灯亮着', active + (active === 1 ? ' light on' : ' lights on'));
  }

  notice(text) {
    this.message.textContent = text;
    this.message.hidden = !text;
  }

  _syncEditButton() {
    if (!this.editBtn) return;
    const isAdmin = this.home?.user ? Boolean(this.home.user.is_admin) : true;
    this.editBtn.hidden = !this.planId || !isAdmin;
  }

  sync() {
    this._syncEditButton();
    const { links, demo } = this.plan;
    const online = !!this.home && this.home.connected !== false && this.home.connection?.connected !== false;
    let changed = false;
    for (const [id, tile] of this.tiles) {
      const entity = online ? this.home.states?.[links.get(id)] : undefined;
      if (!demo && (!tile.loaded || entity !== tile.last)) {
        changed = true;
        tile.loaded = true;
        tile.last = entity;
        this.store.update(id, readLamp(entity));
        this.paint(id);
      } else if (demo) this.paint(id);
    }
    if (!demo && !changed && this.online === online) return;
    this.online = online;
    this.summary();
    this.hint.hidden = !demo && online;
    this.hint.textContent = demo ? this.tr('演示', 'Demo') : this.tr('已断开', 'Offline');
  }

  paint(id) {
    const { tile, input, button, info, busy } = this.tiles.get(id);
    const s = this.store.state.lights[id];
    const dim = s.dimmable && (this.plan.demo || this.plan.links.get(id)?.startsWith('light.'));
    const value = Math.max(1, Math.round(s.brightness * 100));
    tile.classList.toggle('on', s.on);
    tile.classList.toggle('unavailable', !s.available);
    const color = /^#[a-f0-9]{6}$/i.test(s.color) ? s.color :
      s.temp > 4700 ? '#bcddff' : s.temp > 3600 ? '#ffe4ae' : '#ffc06e';
    tile.style.setProperty('--hue', color);
    tile.classList.toggle('adjustable', dim && s.on);
    button.setAttribute('aria-pressed', String(s.on));
    button.disabled = input.disabled = !!busy || !s.available;
    input.hidden = !dim || !s.on;
    input.disabled ||= !s.on;
    input.style.visibility = s.on ? 'visible' : 'hidden';
    if (!input.matches(':active')) {
      input.value = value;
      input.style.setProperty('--value', value + '%');
    }
    info.textContent = !s.available ? this.tr('不可用', 'Unavailable') :
      !s.on ? this.tr('已关闭', 'Off') : dim ? value + '%' : this.tr('已打开', 'On');
  }

  async send(id, percent) {
    const tile = this.tiles.get(id);
    if (!tile || tile.button.disabled) return;
    if (this.plan.demo) {
      const lamp = this.store.state.lights[id];
      this.store.update(id, percent === undefined ? { on: !lamp.on } : { brightness: percent / 100 });
      this.sync();
      return;
    }
    tile.busy = true;
    this.paint(id);
    this.notice('');
    try {
      await command(this.home, this.plan.links, id, percent);
    } catch {
      if (this.tiles?.get(id) === tile) this.notice(this.tr('操作失败，请检查设备和控制权限。', 'Command failed. Check device access.'));
    } finally {
      tile.busy = false;
      if (this.tiles?.get(id) === tile) this.paint(id);
    }
  }
}

if (!customElements.get('ha-house-control')) {
  customElements.define('ha-house-control', HouseControl);
  (window.customCards ??= []).push({
    type: 'ha-house-control', name: 'House Control', preview: true,
    description: 'Interactive 3D lighting · 3D 户型灯光控制',
  });
}
