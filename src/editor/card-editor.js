/**
 * Visual zero-YAML config editor (`<ha-house-control-editor>`) for the House Control Lovelace card.
 *
 * Uses standard Home Assistant CSS custom properties so it blends natively with
 * light/dark HA themes without external UI library dependencies.
 */

const EDITOR_CSS = `
:host {
  display: block;
  color: var(--primary-text-color, #222);
  font-family: var(--paper-font-body1_-_font-family, system-ui, -apple-system, sans-serif);
}
.form {
  display: flex;
  flex-direction: column;
  gap: 14px;
  padding: 4px 0;
}
.row {
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.row.inline {
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}
.grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
}
label {
  font-size: 13px;
  font-weight: 600;
  color: var(--primary-text-color, #222);
}
.hint {
  font-size: 12px;
  color: var(--secondary-text-color, #666);
  line-height: 1.45;
}
select, input[type="text"] {
  width: 100%;
  box-sizing: border-box;
  padding: 9px 10px;
  border-radius: 8px;
  border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.35));
  background: var(--card-background-color, #fff);
  color: var(--primary-text-color, #222);
  font: inherit;
  font-size: 14px;
}
select:focus, input[type="text"]:focus {
  outline: 2px solid var(--primary-color, #03a9f4);
  outline-offset: -1px;
}
.plan-bar {
  display: flex;
  gap: 8px;
  align-items: center;
}
.plan-bar select {
  flex: 1;
}
button.ghost {
  padding: 8px 11px;
  border-radius: 8px;
  border: 1px solid var(--divider-color, rgba(127, 127, 127, 0.35));
  background: transparent;
  color: var(--primary-text-color, #222);
  font: inherit;
  font-size: 13px;
  cursor: pointer;
  white-space: nowrap;
}
button.ghost:hover {
  background: var(--secondary-background-color, rgba(127, 127, 127, 0.12));
}
.check {
  display: flex;
  align-items: center;
  gap: 8px;
  font-weight: 500;
  cursor: pointer;
}
.check input {
  width: 16px;
  height: 16px;
  accent-color: var(--primary-color, #03a9f4);
}
.studio-banner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 10px 12px;
  border-radius: 10px;
  background: var(--secondary-background-color, rgba(127, 127, 127, 0.1));
  font-size: 12.5px;
  line-height: 1.4;
}
.studio-banner a {
  color: var(--primary-color, #03a9f4);
  font-weight: 600;
  text-decoration: none;
  white-space: nowrap;
}
.studio-banner a:hover {
  text-decoration: underline;
}
@media (max-width: 480px) {
  .grid {
    grid-template-columns: 1fr;
  }
}
`;

export class HouseControlCardEditor extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this._config = {};
    this._hass = null;
    this._plans = null;
    this._loadingPlans = false;
    this._planError = null;
  }

  setConfig(config) {
    this._config = { ...(config || {}) };
    this._render();
  }

  set hass(hass) {
    const prevLang = this._hass?.language;
    this._hass = hass;
    if (hass?.callWS && this._plans === null && !this._loadingPlans) {
      this._fetchPlans();
    }
    if (!this.shadowRoot.childElementCount || prevLang !== hass?.language) {
      this._render();
    }
  }

  _zh() {
    return /^zh/i.test(this._config?.language || this._hass?.language || navigator.language);
  }

  _tr(zh, en) {
    return this._zh() ? zh : en;
  }

  async _fetchPlans() {
    if (!this._hass?.callWS) return;
    this._loadingPlans = true;
    this._planError = null;
    try {
      const res = await this._hass.callWS({ type: 'house_control/plans/list' });
      this._plans = Array.isArray(res?.plans) ? res.plans : [];
    } catch {
      this._plans = [];
      this._planError = true;
    } finally {
      this._loadingPlans = false;
      this._render();
    }
  }

  _emit(patch) {
    const next = { ...this._config, ...patch };
    for (const key of ['plan_id', 'title', 'theme', 'language']) {
      if (!next[key]) delete next[key];
    }
    if (next.view_mode === 'isometric') delete next.view_mode;
    if (!next.low_quality) delete next.low_quality;
    if (!next.show_draft) delete next.show_draft;
    this._config = next;
    this.dispatchEvent(new CustomEvent('config-changed', {
      detail: { config: next },
      bubbles: true,
      composed: true,
    }));
  }

  _render() {
    const cfg = this._config || {};
    const plans = this._plans || [];
    const selectedPlanId = cfg.plan_id || '';
    const hasSelectedInList = !selectedPlanId || plans.some(p => p.id === selectedPlanId);

    const root = this.shadowRoot;
    root.innerHTML = `<style>${EDITOR_CSS}</style>
      <div class="form">
        <div class="row">
          <label for="hc-plan">${this._tr('3D 户型模型', '3D Floor Plan')}</label>
          <div class="plan-bar">
            <select id="hc-plan"></select>
            <button class="ghost" type="button" id="hc-refresh">${this._tr('刷新', 'Refresh')}</button>
          </div>
          <span class="hint" id="hc-plan-hint"></span>
        </div>

        <div class="row">
          <label for="hc-title">${this._tr('卡片标题（可选）', 'Card Title (optional)')}</label>
          <input id="hc-title" type="text" placeholder="${this._tr('默认使用户型名称', 'Defaults to plan name')}">
        </div>

        <div class="grid">
          <div class="row">
            <label for="hc-theme">${this._tr('视觉主题', 'Visual Theme')}</label>
            <select id="hc-theme">
              <option value="">${this._tr('跟随户型设置', 'Follow plan default')}</option>
              <option value="natural">${this._tr('自然原木 (Natural)', 'Natural Oak')}</option>
              <option value="architectural">${this._tr('纯白建筑 (Architectural)', 'Architectural White')}</option>
              <option value="night">${this._tr('简约夜间 (Night)', 'Minimal Night')}</option>
            </select>
          </div>

          <div class="row">
            <label for="hc-view">${this._tr('默认视角', 'Default View')}</label>
            <select id="hc-view">
              <option value="isometric">${this._tr('三维斜俯视', '3D Isometric')}</option>
              <option value="top">${this._tr('二维俯视', '2D Top View')}</option>
            </select>
          </div>

          <div class="row">
            <label for="hc-lang">${this._tr('界面语言', 'Language')}</label>
            <select id="hc-lang">
              <option value="">${this._tr('自动跟随 HA', 'Auto (follow HA)')}</option>
              <option value="zh-Hans">简体中文</option>
              <option value="en">English</option>
            </select>
          </div>

          <div class="row" style="justify-content: flex-end;">
            <label class="check">
              <input id="hc-lowq" type="checkbox">
              <span>${this._tr('低画质节能模式', 'Low-quality power saver')}</span>
            </label>
            <label class="check">
              <input id="hc-draft" type="checkbox">
              <span>${this._tr('优先显示未发布草稿', 'Show unpublished draft')}</span>
            </label>
          </div>
        </div>

        <div class="studio-banner">
          <span>${this._tr('新建户型、用 AI 建模、微调家具或绑定灯光实体，请前往侧边栏工作台。', 'Create plans, model with AI, tweak furniture, or bind lights in the sidebar Studio.')}</span>
          <a href="/house-control">${this._tr('打开 3D 工作台 →', 'Open 3D Studio →')}</a>
        </div>
      </div>`;

    const planSel = root.querySelector('#hc-plan');
    planSel.add(new Option(this._tr('内置演示公寓（零配置）', 'Built-in Studio Demo'), ''));
    for (const p of plans) {
      const badge = p.hasPublished
        ? (p.hasDraft ? this._tr('（已发布 + 草稿）', ' (published + draft)') : this._tr('（已发布）', ' (published)'))
        : this._tr('（仅草稿）', ' (draft only)');
      planSel.add(new Option(`${p.name || p.id} — ${p.id}${badge}`, p.id));
    }
    if (!hasSelectedInList) {
      planSel.add(new Option(`${selectedPlanId}${this._tr('（未找到）', ' (not found)')}`, selectedPlanId));
    }
    planSel.value = selectedPlanId;

    const planHint = root.querySelector('#hc-plan-hint');
    if (this._loadingPlans) {
      planHint.textContent = this._tr('正在加载已保存的户型…', 'Loading saved plans…');
    } else if (this._planError) {
      planHint.textContent = this._tr('未检测到 House Control 集成，将使用内置演示或手动 YAML 配置。', 'House Control integration not detected; using built-in demo or YAML config.');
    } else if (!plans.length) {
      planHint.textContent = this._tr('还没有保存的户型。打开左侧「House Control」工作台，通过 AI 或导入创建您的第一个户型。', 'No saved plans yet. Open the sidebar "House Control" Studio to create one via AI or import.');
    } else {
      planHint.textContent = this._tr(`已找到 ${plans.length} 个保存的户型，发布或绑定更新后卡片会自动实时刷新。`, `${plans.length} saved plan(s) found. Cards auto-refresh live on publish or binding updates.`);
    }

    const titleEl = root.querySelector('#hc-title');
    const themeEl = root.querySelector('#hc-theme');
    const viewEl = root.querySelector('#hc-view');
    const langEl = root.querySelector('#hc-lang');
    const lowqEl = root.querySelector('#hc-lowq');
    const draftEl = root.querySelector('#hc-draft');

    titleEl.value = cfg.title || '';
    themeEl.value = cfg.theme || '';
    viewEl.value = cfg.view_mode || 'isometric';
    langEl.value = cfg.language || '';
    lowqEl.checked = Boolean(cfg.low_quality);
    draftEl.checked = Boolean(cfg.show_draft);

    planSel.onchange = () => this._emit({ plan_id: planSel.value });
    titleEl.onchange = () => this._emit({ title: titleEl.value.trim() });
    themeEl.onchange = () => this._emit({ theme: themeEl.value });
    viewEl.onchange = () => this._emit({ view_mode: viewEl.value });
    langEl.onchange = () => this._emit({ language: langEl.value });
    lowqEl.onchange = () => this._emit({ low_quality: lowqEl.checked });
    draftEl.onchange = () => this._emit({ show_draft: draftEl.checked });
    root.querySelector('#hc-refresh').onclick = () => this._fetchPlans();
  }
}

if (!customElements.get('ha-house-control-editor')) {
  customElements.define('ha-house-control-editor', HouseControlCardEditor);
}
