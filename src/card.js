import { createWorld } from '../vendor/house-control/web/src/three/world.js';
import { prepare, readLamp, command, makeStore } from './lighting.js';
import css from './card.css';

const studioNames = {
  'main.ceiling': ['主灯', 'Pendant'], 'main.bed': ['床头灯', 'Bedside'],
  'main.desk': ['书桌灯', 'Desk'], 'main.shelf': ['书架灯带', 'Shelf'],
  'bath.ceiling': ['浴室灯', 'Bathroom'], 'hall.ceiling': ['玄关灯', 'Hall'],
};

class HouseControl extends HTMLElement {
  static getStubConfig() { return { bindings: {} }; }

  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
  }

  getCardSize() { return 12; }

  setConfig(config) {
    const prepared = prepare(config);
    this.stop();
    this.plan = prepared;
    this.titleText = config.title;
    this.configLanguage = config.language;
    this.store = makeStore(prepared);
    if (this.isConnected) this.start();
  }

  set hass(hass) {
    this.home = hass;
    if (!this.tiles) return;
    if (this.chinese !== this.useChinese()) {
      this.stop();
      this.start();
    } else this.sync();
  }

  connectedCallback() { if (this.plan && !this.tiles) this.start(); }
  disconnectedCallback() { this.stop(); }

  stop() {
    this.observer?.disconnect();
    this.visibility?.disconnect();
    this.world?.dispose();
    this.world = this.tiles = null;
    this.shadowRoot.replaceChildren();
  }

  useChinese() {
    return /^zh/i.test(this.configLanguage || this.home?.language || navigator.language);
  }

  start() {
    const { model, links, builtin, demo } = this.plan;
    const root = this.shadowRoot;
    this.chinese = this.useChinese();
    const tr = this.tr = (zh, en) => this.chinese ? zh : en;
    root.innerHTML = `<style></style><ha-card>
      <header><h2></h2><select hidden></select><button type="button"></button></header>
      <canvas></canvas>
      <div class="bar"><span></span><small></small></div>
      <div class="controls"></div>
      <p class="message" role="status" hidden></p>
    </ha-card>`;
    const find = selector => root.querySelector(selector);
    find('style').textContent = css;
    find('h2').textContent = this.titleText || (builtin ? tr('我的公寓', 'Studio') : model.name);
    this.hint = find('.bar small');
    this.message = find('.message');
    const reset = find('header button');
    reset.textContent = tr('复位', 'Reset');
    reset.onclick = () => { this.world?.focus(null); this.world?.resetView(); };
    const levels = find('select');
    levels.hidden = model.levels.length < 2;
    levels.setAttribute('aria-label', tr('楼层', 'Floor'));
    for (const level of model.levels) levels.add(new Option(level.name || level.id, level.id));
    levels.onchange = () => this.world?.setLevel(levels.value);
    this.tiles = new Map();
    for (const lamp of model.lights) {
      if (!demo && !links.has(lamp.id)) continue;
      const name = builtin && studioNames[lamp.id] ? tr(...studioNames[lamp.id]) : lamp.name;
      const tile = document.createElement('div');
      tile.className = 'tile';
      tile.innerHTML = '<button type="button"><span class="label"><b></b></span><small></small></button><input type="range" min="1" max="100" hidden>';
      const button = tile.querySelector('button');
      const input = tile.querySelector('input');
      tile.querySelector('b').textContent = name;
      input.setAttribute('aria-label', name + tr('亮度', ' brightness'));
      const info = tile.querySelector('small');
      input.oninput = () => {
        info.textContent = input.value + '%';
        input.style.setProperty('--value', input.value + '%');
      };
      input.onchange = () => this.send(lamp.id, input.valueAsNumber);
      button.onclick = () => this.send(lamp.id);
      this.tiles.set(lamp.id, { tile, button, input, info, name });
      find('.controls').append(tile);
    }
    this.sync();
    const canvas = find('canvas');
    canvas.setAttribute('aria-label', tr('三维户型', '3D floor plan'));
    try {
      this.world = createWorld(canvas, model, this.store, {
        onPick: t => {
          if (t?.kind === 'light') this.send(t.id);
          else this.world.focus(t);
        },
        onHover: t => { canvas.title = this.tiles.get(t?.id)?.name ?? ''; },
        onLevel: id => { levels.value = id; },
      });
      this.world.setInsets(12, 12);
      this.observer = new ResizeObserver(() => this.world?.resize());
      this.observer.observe(canvas);
      this.visibility = new IntersectionObserver(([entry]) => this.world?.setRunning(entry.isIntersecting));
      this.visibility.observe(canvas);
      if (!matchMedia('(prefers-reduced-motion: reduce)').matches) this.world.intro();
    } catch (error) {
      console.warn('House Control: renderer unavailable', error);
      canvas.hidden = reset.hidden = levels.hidden = true;
      this.notice(tr('无法显示三维户型，请检查 WebGL 2 支持。', '3D view unavailable. Check WebGL 2 support.'));
    }
  }

  notice(text) {
    this.message.textContent = text;
    this.message.hidden = !text;
  }

  sync() {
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
    const active = [...this.tiles.keys()].filter(id => this.store.state.lights[id].on).length;
    this.shadowRoot.querySelector('.bar span').textContent = this.tr(active + ' 盏灯亮着', active + (active === 1 ? ' light on' : ' lights on'));
    this.hint.textContent = demo ? this.tr('演示 · 未连接设备', 'Demo · No devices') :
      online ? 'Home Assistant' : this.tr('连接已断开', 'Disconnected');
  }

  paint(id) {
    const { tile, input, button, info, busy } = this.tiles.get(id);
    const s = this.store.state.lights[id];
    const dim = s.dimmable && (this.plan.demo || this.plan.links.get(id)?.startsWith('light.'));
    const value = Math.max(1, Math.round(s.brightness * 100));
    tile.classList.toggle('on', s.on);
    button.setAttribute('aria-pressed', String(s.on));
    button.disabled = input.disabled = !!busy || !s.available;
    input.hidden = !dim;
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
