/**
 * Native Home Assistant Sidebar Panel (`<house-control-panel>`).
 *
 * Registered via `panel_custom.async_register_panel` inside `custom_components/house_control`.
 * Delivers a unified Control ↔ Edit Path-A workflow inside Home Assistant:
 *  - Opens directly in full-viewport 3D Control Mode with live HA lighting toggles, brightness
 *    sliders, room filtering, and 3D fixture click control.
 *  - One-click "Edit Floor Plan" toggles the slide-out editor drawer on the exact same 3D canvas:
 *    Edit Model (room/furniture/scale/validation), Bindings (HA area & light matcher), History,
 *    and Floor Plan Underlay / Import-Export.
 *  - Supports deep links from dashboard cards (`/house-control?plan_id=<id>&mode=edit`).
 *  - Live auto-refresh on `house_control_plan_updated` events when an AI client edits a draft via
 *    Home Assistant's built-in MCP Server / Assist, while keeping draft-first publish safety intact.
 */

import { watchViewport } from './viewport.js';
import studioCss from './studio.css';
import { FLOOR_MATERIALS, THEMES, WALL_MATERIALS } from '../model/constants.js';
import { exportPlanJSON } from '../importers/json.js';
import { exportPlanYAML, parsePlanAuto } from '../importers/yaml.js';
import { createFloorPlanScene } from '../renderer/scene.js';
import { prepare, readLamp, command, makeStore, visibleLamps } from '../lighting.js';
import { glyph } from '../icons.js';
import { CorrectionController } from './correction.js';
import sample50 from '../../examples/plans/apt_50m2.json' with { type: 'json' };
import sample100 from '../../examples/plans/apt_100m2.json' with { type: 'json' };
import sample160 from '../../examples/plans/apt_160m2.json' with { type: 'json' };

const BUILTIN_TEMPLATES = {
  apt_50m2: { label: '示例：50㎡ 一室一厅', plan: sample50 },
  apt_100m2: { label: '示例：100㎡ 三室两厅', plan: sample100 },
  apt_160m2: { label: '示例：160㎡ 不规则大户型', plan: sample160 },
};

const HA_AI_PROMPT_ZH = `请根据我上传的住宅户型平面图，使用 Home Assistant 中的 House Control 工具（house_control__*）帮我建立 3D 户型草稿：

1. 先调用 house_control__get_guide 获取坐标规范、家具目录以及我 Home Assistant 中真实的楼层、区域和灯具列表。
2. 识别户型方向与比例尺（若无尺寸标注，请保持正确比例并将 metadata.estimatedDimensions 设为 true，不要把估算尺寸标为实测值）。
3. 调用 house_control__create_plan 创建草稿，然后用 house_control__apply_operations 批量添加房间多边形（相邻房间共享精确边界坐标）、独立隔断、门窗（普通门/推拉门/阳台落地推拉门/普通窗/落地窗/飘窗）和主要简约家具（不要添加不存在的房间或杂物）。
4. 调用 house_control__validate_plan（必要时调用 house_control__repair_plan）修复所有错误。
5. 调用 house_control__get_top_view 与原图核对，再调用 house_control__get_isometric_view 检查三维比例。
6. 向我汇报房间面积与待确认项；我会在 Home Assistant 左侧边栏的 House Control 中实时查看 3D 效果，待我确认后再调用 house_control__publish_plan(confirm=true) 正式发布。`;

const HA_AI_PROMPT_EN = `Analyze my uploaded residential floor plan image and build a 3D floor plan draft using Home Assistant's House Control tools (house_control__*):

1. Call house_control__get_guide first to read the coordinate rules, furniture catalog, and my Home Assistant's real floors, areas, and entities.
2. Determine orientation and scale (if no dimension labels exist, preserve visual proportions, set metadata.estimatedDimensions = true, and ask me for one known wall length afterward to run calibrate_scale).
3. Call house_control__create_plan, then batch rooms (adjacent rooms share exact boundary coordinates), openings, and essential minimalist furniture via house_control__apply_operations (no invented clutter).
4. Call house_control__validate_plan (and house_control__repair_plan if needed) until there are 0 errors.
5. Call house_control__get_top_view and house_control__get_isometric_view to verify layout and proportions.
6. Summarize room areas and uncertain items. I will inspect the live 3D draft in Home Assistant's House Control panel and confirm before you call house_control__publish_plan(confirm=true).`;

const PANEL_EXTRA_CSS = `
:host {
  display: block;
  height: 100vh;
  height: var(--hc-height, 100dvh);
  min-height: 0;
  min-width: 0;
  width: 100%;
  overflow: hidden;
  color: var(--text);
}
.rail-probe { position: absolute; inset: 0 auto auto 0; visibility: hidden; pointer-events: none; width: var(--rail-right); height: var(--rail-left); }
.panel-root {
  container: panel / size;
  --rail-left: env(safe-area-inset-left, 0px);
  --rail-right: env(safe-area-inset-right, 0px);
  /* Apply only the part of a system rail that still overlaps HA. */
  padding-left: max(0px, calc(var(--rail-left) - var(--hc-left, 0px)));
  padding-right: max(0px, calc(var(--rail-right) - var(--hc-right, 0px)));
  height: 100%;
  width: 100%;
  overflow: hidden;
  background: var(--bg);
  color: var(--text);
  font: 13.5px/1.45 -apple-system, BlinkMacSystemFont, "SF Pro Text", "Segoe UI", system-ui, sans-serif;
}
.app {
  width: 100%;
  height: 100%;
}
.app.mode-control {
  grid-template-columns: minmax(0, 1fr);
}
.app.mode-control .sidebar {
  display: none;
}
.app.mode-edit {
  grid-template-columns: minmax(0, 1fr) clamp(312px, 26vw, 356px);
}
.sidebar {
  min-width: 0;
  overflow-x: hidden;
  overflow-y: auto;
  padding: 14px;
}
.sidebar select.ctrl, .sidebar input.ctrl { width: 100%; }
.topbar select.ctrl { max-width: 190px; }
.tabs {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 4px;
  background: var(--surface);
  padding: 4px;
  border-radius: 12px;
  border: 1px solid var(--border);
}
.tabs button {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  padding: 6px 3px;
  font-size: 11.5px;
  border-radius: 8px;
}
.tab-intro {
  font-size: 12px;
  line-height: 1.45;
  color: var(--muted);
  padding: 8px 10px;
  border-radius: 10px;
  background: var(--surface);
  border: 1px solid var(--border);
}
.draft-pill {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: 11.5px;
  font-weight: 600;
  color: var(--accent);
  background: rgba(168, 111, 60, 0.14);
  border: 1px solid rgba(168, 111, 60, 0.34);
  border-radius: 99px;
  padding: 4px 10px;
  cursor: pointer;
  white-space: nowrap;
}
.draft-pill:hover {
  background: rgba(168, 111, 60, 0.22);
}
.live-dot { width: 7px; height: 7px; border-radius: 50%; background: var(--ok); display: inline-block; flex-shrink: 0; }
.live-pill { display: inline-flex; align-items: center; gap: 5px; font-size: 11.5px; color: var(--muted); padding: 4px 8px; white-space: nowrap; }
.toast { position: absolute; bottom: 86px; left: 50%; transform: translateX(-50%); z-index: 20; background: var(--text); color: var(--bg); padding: 7px 14px; border-radius: 99px; font-size: 12.5px; box-shadow: 0 8px 24px rgba(0,0,0,0.22); pointer-events: none; transition: opacity 200ms; }
.underlay-layer { position: absolute; inset: 0; display: grid; place-items: center; pointer-events: none; z-index: 2; overflow: hidden; }
.underlay-layer img { max-width: 82%; max-height: 82%; object-fit: contain; transform-origin: center; }
.bottom-dock {
  position: absolute;
  bottom: 14px;
  left: 14px;
  right: 14px;
  z-index: 10;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  pointer-events: none;
}
.light-dock {
  display: flex;
  align-items: center;
  gap: 8px;
  max-width: 100%;
  overflow-x: auto;
  padding: 6px 8px;
  border-radius: 16px;
  background: var(--panel);
  border: 1px solid var(--border);
  backdrop-filter: blur(16px);
  box-shadow: 0 10px 28px rgba(0, 0, 0, 0.12);
  pointer-events: auto;
  scrollbar-width: none;
}
.light-dock::-webkit-scrollbar { display: none; }
.light-summary {
  font-size: 11.5px;
  color: var(--muted);
  padding: 0 6px;
  white-space: nowrap;
  flex-shrink: 0;
}
.light-pill {
  display: flex;
  flex-direction: column;
  gap: 5px;
  min-width: 132px;
  max-width: 180px;
  padding: 7px 10px;
  border-radius: 12px;
  border: 1px solid var(--border);
  background: var(--surface);
  color: var(--text);
  transition: border-color 140ms, background 140ms;
  flex-shrink: 0;
}
.light-pill.on {
  border-color: rgba(168, 111, 60, 0.48);
  background: color-mix(in srgb, var(--accent) 13%, var(--surface));
}
.light-pill.unavailable { opacity: 0.52; }
.light-pill-btn {
  display: flex;
  align-items: center;
  gap: 7px;
  width: 100%;
  border: 0;
  background: transparent;
  padding: 0;
  text-align: left;
  cursor: pointer;
  color: inherit;
}
.light-pill-btn:disabled { cursor: default; }
.light-pill-icon {
  width: 26px;
  height: 26px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  background: rgba(127, 127, 127, 0.12);
  color: var(--muted);
  flex-shrink: 0;
}
.light-pill.on .light-pill-icon {
  background: var(--accent);
  color: var(--accent-text);
}
.light-pill-icon svg { width: 15px; height: 15px; display: block; }
.light-pill-meta { min-width: 0; flex: 1; display: flex; flex-direction: column; }
.light-pill-meta b {
  font-size: 12px;
  font-weight: 600;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.light-pill-meta small {
  font-size: 11px;
  color: var(--muted);
}
.light-pill.on .light-pill-meta small { color: var(--accent); font-weight: 560; }
.light-pill input[type="range"] {
  width: 100%;
  height: 4px;
  accent-color: var(--accent);
  cursor: ew-resize;
}
.bind-row { display: flex; flex-direction: column; gap: 4px; padding: 8px; border-radius: 10px; border: 1px solid var(--border); background: var(--panel); }
.bind-row b { font-size: 12.5px; color: var(--text); }
.bind-row small { font-size: 11px; color: var(--muted); }
.rev-row { display: flex; justify-content: space-between; align-items: center; gap: 8px; padding: 7px 8px; border-radius: 10px; border: 1px solid var(--border); background: var(--panel); font-size: 12px; }
.draft-banner { background: rgba(168, 111, 60, 0.12); border: 1px solid rgba(168, 111, 60, 0.34); color: var(--text); border-radius: 12px; padding: 9px 10px; display: flex; flex-direction: column; gap: 7px; word-break: break-word; }
.menu-btn { display: none; }
.modal-backdrop {
  position: fixed;
  inset: 0;
  z-index: 60;
  background: rgba(16, 17, 20, 0.46);
  backdrop-filter: blur(6px);
  display: grid;
  place-items: center;
  padding: 16px;
}
.modal-card {
  width: min(580px, 100%);
  max-height: min(86dvh, 720px);
  background: var(--surface);
  color: var(--text);
  border: 1px solid var(--border);
  border-radius: 20px;
  box-shadow: 0 24px 60px rgba(0, 0, 0, 0.28);
  display: flex;
  flex-direction: column;
  overflow: hidden;
}
.modal-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 15px 18px 12px;
  border-bottom: 1px solid var(--border);
}
.modal-head h2 {
  margin: 0;
  font-size: 15.5px;
  font-weight: 650;
  color: var(--text);
}
.modal-body {
  padding: 14px 18px;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.modal-foot {
  display: flex;
  justify-content: flex-end;
  align-items: center;
  gap: 8px;
  padding: 12px 18px 15px;
  border-top: 1px solid var(--border);
}
.guide-steps {
  margin: 0;
  padding: 10px 12px 10px 26px;
  border-radius: 12px;
  background: var(--panel);
  border: 1px solid var(--border);
  font-size: 12.5px;
  line-height: 1.55;
  color: var(--text);
}
.guide-steps li + li { margin-top: 4px; }
.prompt-area {
  width: 100%;
  min-height: 210px;
  resize: vertical;
  padding: 11px 12px;
  border-radius: 12px;
  border: 1px solid var(--border);
  background: var(--panel);
  color: var(--text);
  font: 12.5px/1.55 ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
}
.prompt-area:focus {
  outline: 2px solid var(--accent);
  outline-offset: -1px;
}
.radio-cards {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
}
.radio-card {
  display: flex;
  gap: 8px;
  align-items: flex-start;
  padding: 10px;
  border-radius: 12px;
  border: 1px solid var(--border);
  background: var(--panel);
  cursor: pointer;
  font-size: 12.5px;
}
.radio-card input { margin-top: 2px; accent-color: var(--accent); }
.radio-card small { display: block; color: var(--muted); font-size: 11px; margin-top: 2px; }
.btn.subtle {
  border: 1px solid var(--border);
  background: var(--panel);
  padding: 6px 12px;
}
.modal-foot .btn { padding: 7px 14px; font-size: 13px; }
@media (max-width: 900px) {
  .app.mode-control { grid-template-columns: 1fr; grid-template-rows: 1fr; }
  .app.mode-edit { grid-template-columns: 1fr; grid-template-rows: 54% 46%; }
  .menu-btn { display: inline-flex; }
  .radio-cards { grid-template-columns: 1fr; }
  .bottom-dock { bottom: 8px; left: 8px; right: 8px; }
}
/* The HA content column can be much narrower than the browser window. */
.viewport { min-height: 0; container: scene / size; }
#lightsToggle { display: none; }
@container panel (max-width: 900px) {
  .app.mode-edit { grid-template-columns: minmax(0, 1fr); grid-template-rows: 55% 45%; }
  .app.mode-control { grid-template-rows: minmax(0, 1fr); }
  .sidebar { min-height: 0; }
}
@container panel (max-height: 440px) and (min-width: 600px) {
  .app.mode-edit { grid-template-columns: minmax(0, 1fr) 290px; grid-template-rows: 100%; }
}
@container scene (max-width: 1200px) or (max-height: 620px) {
  .topbar, .bottom-dock {
    position: static;
    flex: none;
    min-width: 0;
    padding: 5px 6px;
  }
  .topbar {
    padding-top: max(5px, env(safe-area-inset-top));
    flex-wrap: nowrap;
    overflow-x: auto;
    pointer-events: auto;
    scrollbar-width: none;
    gap: 5px;
  }
  .topbar::-webkit-scrollbar { display: none; }
  .topbar .pill-group { flex: none; white-space: nowrap; padding: 2px; }
  .topbar .brand { display: none; }
  .topbar select.ctrl { width: clamp(108px, 34cqw, 176px); min-width: 0; }
  .menu-btn { display: inline-flex; }
  .topbar button, .room-chips button {
    display: inline-flex; align-items: center; justify-content: center;
    height: 36px; line-height: 1.2; padding: 0 9px; flex: none; margin: 0;
  }
  .topbar select.ctrl { height: 36px; margin: 0; padding-block: 0; }
  .topbar svg { flex: none; pointer-events: none; }
  .light-dock, .room-chips { width: 100%; }
  .room-chips > button { flex-grow: 1; }
  .light-dock { align-items: stretch; }
  .light-pill { flex: 1 0 132px; max-width: none; }
  .light-summary { align-self: center; }
  .light-pill-btn { min-height: 36px; }
  .light-dock:not(:has(input)) .light-pill-btn { flex: 1; }
  canvas#stage { min-height: 0; height: 0; flex: 1 1 0; }
  .bottom-dock { gap: 5px; padding-bottom: max(5px, env(safe-area-inset-bottom)); }
  .bottom-dock > div { min-width: 0; }
  .room-chips { padding: 2px; }
}
@container scene (max-height: 460px) {
  .bottom-dock { flex-direction: row; }
  .bottom-dock:has(.light-dock:not([hidden])) #lightsToggle {
    display: inline-flex; align-items: center; justify-content: center; pointer-events: auto; flex: none; height: 36px;
  }
  .bottom-dock:not(.show-lights) .light-dock,
  .bottom-dock.show-lights:has(.light-dock:not([hidden])) .room-chips { display: none; }
  .light-summary { display: none; }
  .light-dock, .light-pill { padding: 3px; }
  .topbar { padding-bottom: 2px; }
  .bottom-dock { padding-top: 2px; }
}

.panel-root.host-inset { padding-inline: 0; }
#railMode { display: none; }
@container scene (max-width: 1200px) {
  .has-rail #railMode { display: inline-flex; }
}
#moreTools, .short-label { display: none; }
@container scene (max-width: 1050px) {
  .topbar { display: grid; grid-template-columns: minmax(0, 1fr) auto auto; overflow: visible; gap: 4px; }
  .topbar .pill-group { min-width: 0; gap: 2px; }
  .topbar button { padding-inline: 7px; min-width: 34px; }
  .topbar select.ctrl { flex: 1; width: 0; padding-inline: 4px; max-width: none; }
  .topbar .long-label { display: none; }
  .topbar .short-label { display: inline; }
  #moreTools { display: inline-flex; background: var(--panel); font-size: 15px; height: 42px; width: 42px; border: 1px solid var(--border); border-radius: 14px; }
  #extraTools {
    display: none; position: absolute; top: 100%; right: 6px;
    padding: 6px; width: min(290px, 96%); flex-wrap: wrap;
    max-height: 65cqh; overflow-y: auto;
  }
  #moreTools[aria-expanded="true"] + #extraTools { display: flex; }
  .topbar { position: relative; inset: auto; z-index: 11; }
}
@container scene (max-width: 700px) {
  .light-pill { min-width: 0; flex: 0 0 max(96px, calc((100% - 82px) / 2)); }
  .light-summary { width: 66px; text-align: center; padding: 0; }
  .light-dock .light-pill:last-child:nth-child(2) { flex-grow: 1; }
}
@container scene (max-width: 350px) {
  .topbar button { padding-inline: 4px; min-width: 30px; }
  #moreTools { width: 34px; }
  .topbar, .bottom-dock { padding-inline: 3px; }
  .topbar { gap: 2px; }
  .light-summary { width: 54px; font-size: 10px; }
  .light-pill { padding-inline: 5px; flex-basis: calc((100% - 70px) / 2); }
  .light-pill-btn { gap: 4px; }
}

`;

function esc(s) {
  return String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function downloadText(filename, content) {
  const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = filename;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

class HouseControlPanel extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this._hass = null;
    this._route = null;
    this._unsubEvent = null;
    this._scene = null;
    this._controller = null;
    this._plans = [];
    this._activePlanId = null;
    this._planSource = 'template'; // 'draft' | 'published' | 'template'
    this._hasDraft = false;
    this._hasPublished = false;
    this._bindings = {};
    this._areaBindings = {};
    this._suggestions = null;
    this._haContext = { floors: [], areas: [], entities: [] };
    this._revisions = [];
    this._mode = 'control'; // 'control' | 'edit'
    this._tab = 'edit'; // 'edit' | 'bindings' | 'revisions' | 'tools'
    this._theme = 'natural';
    this._viewMode = 'isometric';
    this._lowQuality = false;
    this._focusedRoomId = null;
    this._lightPlan = null;
    this._lightStore = null;
    this._lightLastStates = new Map();
    this._underlayUrl = null;
    this._underlayOpacity = 0.35;
    this._underlayScale = 1.0;
    this._saveTimer = null;
    this._toastTimer = null;
    this._initialized = false;
    this._urlLocationHandler = null;
  }

  set hass(hass) {
    const first = !this._hass;
    this._hass = hass;
    if (first && this.isConnected) {
      this._boot();
    } else if (this._initialized) {
      this._syncLights();
    }
  }

  get narrow() { return this._narrow; }
  set narrow(value) {
    this._narrow = value;
    this._viewportWatch?.settle();
  }

  set route(route) {
    this._route = route;
    if (this._initialized) this._applyUrlIntent();
  }

  connectedCallback() {
    if (this._hass && !this._initialized) this._boot();
  }

  disconnectedCallback() {
    this._viewportWatch?.dispose();
    this._viewportWatch = null;
    if (this._unsubEvent) {
      this._unsubEvent();
      this._unsubEvent = null;
    }
    if (this._saveTimer) clearTimeout(this._saveTimer);
    if (this._underlayUrl) URL.revokeObjectURL(this._underlayUrl);
    if (this._modalEscHandler) {
      window.removeEventListener('keydown', this._modalEscHandler);
      this._modalEscHandler = null;
    }
    if (this._urlLocationHandler) {
      window.removeEventListener('location-changed', this._urlLocationHandler);
      window.removeEventListener('popstate', this._urlLocationHandler);
      this._urlLocationHandler = null;
    }
    this._scene?.dispose();
    this._scene = null;
    this._initialized = false;
  }

  _zh() {
    return /^zh/i.test(this._hass?.language || navigator.language);
  }

  _tr(zh, en) {
    return this._zh() ? zh : en;
  }

  _isAdmin() {
    return this._hass?.user ? Boolean(this._hass.user.is_admin) : true;
  }

  _readUrlIntent() {
    try {
      const params = new URLSearchParams(window.location.search || '');
      return {
        planId: params.get('plan_id') || null,
        mode: params.get('mode') === 'edit' ? 'edit' : (params.get('mode') === 'control' ? 'control' : null),
      };
    } catch {
      return { planId: null, mode: null };
    }
  }

  async _applyUrlIntent() {
    const { planId, mode } = this._readUrlIntent();
    if (planId && planId !== this._activePlanId && this._plans.some((p) => p.id === planId)) {
      await this._loadHAPlan(planId);
    }
    if (mode === 'edit' && this._isAdmin()) {
      this._setMode('edit');
    } else if (mode === 'control') {
      this._setMode('control');
    }
  }

  _toast(msg) {
    const el = this.shadowRoot.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.hidden = false;
    if (this._toastTimer) clearTimeout(this._toastTimer);
    this._toastTimer = setTimeout(() => { el.hidden = true; }, 2600);
  }

  async _boot() {
    this._initialized = true;
    const intent = this._readUrlIntent();
    this._mode = intent.mode === 'edit' && this._isAdmin() ? 'edit' : 'control';

    const root = this.shadowRoot;
    root.innerHTML = `<style>${studioCss}\n${PANEL_EXTRA_CSS}</style>
    <div class="panel-root" id="panelRoot" data-theme="natural">
      <div class="rail-probe" aria-hidden="true"></div>
      <div class="app mode-${this._mode}" id="appShell">
        <main class="viewport">
          <div class="topbar">
            <div class="pill-group">
              <button class="btn menu-btn" id="haMenuBtn" type="button" aria-label="Menu"><svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M2 4H16M2 9H16M2 14H16" stroke="currentColor" stroke-width="1.6"/></svg></button>
              <div class="brand">House Control <small id="brandMode"></small></div>
              <select class="ctrl" id="planSelect" aria-label="Plan"></select>
              <button class="draft-pill" id="draftIndicator" type="button" hidden><span class="long-label">${this._tr('有未发布草稿', 'Unpublished Draft')}</span><span class="short-label">${this._tr('草稿', 'Draft')}</span></button>
              <button class="btn" id="newPlanBtn" type="button" hidden>+ ${this._tr('新建', 'New')}</button>
            </div>
            <div class="pill-group">
              <button class="btn active" id="viewIsoBtn" type="button"><span class="long-label">${this._tr('3D 斜俯视', '3D')}</span><span class="short-label">3D</span></button>
              <button class="btn" id="viewTopBtn" type="button"><span class="long-label">${this._tr('俯视图', 'Top')}</span><span class="short-label">${this._tr('俯视', 'Top')}</span></button>
              <button class="btn" id="resetCamBtn" type="button">${this._tr('重置', 'Reset')}</button>
            </div>
            <button class="btn" id="moreTools" type="button" aria-controls="extraTools" aria-expanded="false" aria-label="${this._tr('更多工具', 'More tools')}"><svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><circle cx="4" cy="10" r="1.6"/><circle cx="10" cy="10" r="1.6"/><circle cx="16" cy="10" r="1.6"/></svg></button>
            <div class="pill-group" id="extraTools">
              <button class="btn active" data-theme-btn="natural" type="button">${this._tr('自然', 'Natural')}</button>
              <button class="btn" data-theme-btn="architectural" type="button">${this._tr('纯白', 'White')}</button>
              <button class="btn" data-theme-btn="night" type="button">${this._tr('夜间', 'Night')}</button>
              <button class="btn" id="railMode" type="button"></button>
              <button class="btn" id="lowQBtn" type="button" hidden>${this._tr('省电', 'Low-Q')}</button>
              <button class="btn" id="copyPromptBtn" type="button" hidden>${this._tr('复制 AI 提示词', 'Copy AI Prompt')}</button>
              <button class="btn primary" id="enterEditBtn" type="button">${this._tr('✎ 编辑户型', '✎ Edit')}</button>
              <button class="btn primary" id="donePublishBtn" type="button" hidden>${this._tr('✓ 完成并发布', '✓ Publish')}</button>
              <button class="btn" id="exitEditBtn" type="button" hidden>${this._tr('完成编辑', 'Done')}</button>
              <span class="live-pill" id="livePill" hidden><span class="live-dot"></span>${this._tr('实时同步', 'Live')}</span>
            </div>
          </div>

          <div class="underlay-layer" id="underlayLayer" hidden>
            <img id="underlayImg" alt="Floor plan underlay">
          </div>
          <canvas id="stage" aria-label="3D floor plan"></canvas>
          <div class="fallback" id="webglFallback" hidden>
            <div>
              <h2>${this._tr('WebGL 2 不可用', 'WebGL 2 Unavailable')}</h2>
              <p>${this._tr('请检查浏览器 WebGL 2 硬件加速。右侧校验、绑定与导入导出仍可使用。', 'Check WebGL 2 support. Right-side controls remain active.')}</p>
            </div>
          </div>
          <div class="toast" id="toast" hidden></div>

          <div class="bottom-dock">
            <button class="btn" id="lightsToggle" type="button" aria-controls="lightDock" aria-expanded="false">${this._tr('灯光', 'Lights')}</button>
            <div class="light-dock" id="lightDock" hidden></div>
            <div class="room-chips" id="roomChips"></div>
          </div>
        </main>

        <aside class="sidebar">
          <div class="tabs" id="tabBar">
            <button class="btn active" data-tab="edit" type="button">${this._tr('编辑模型', 'Edit Model')}</button>
            <button class="btn" data-tab="bindings" type="button">${this._tr('设备绑定', 'Bindings')}</button>
            <button class="btn" data-tab="revisions" type="button">${this._tr('版本', 'History')}</button>
            <button class="btn" data-tab="tools" type="button">${this._tr('对照户型图', 'Floor Plan')}</button>
          </div>
          <div id="tabBody" style="display:flex;flex-direction:column;gap:12px;"></div>
        </aside>
      </div>
      <div class="modal-backdrop" id="modalBackdrop" hidden></div>
    </div>`;

    this._controller = new CorrectionController(structuredClone(sample100), {
      onChange: ({ reason, plan, selected }) => {
        if (this._scene && (reason === 'mutate' || reason === 'undo' || reason === 'redo' || reason === 'load')) {
          this._scene.setPlan(plan, { keepCamera: reason !== 'load' });
          this._rebuildLightState();
        }
        if (this._scene) this._scene.setSelected(this._mode === 'edit' ? selected : null);
        if (reason === 'mutate' || reason === 'undo' || reason === 'redo') {
          this._scheduleAutoSaveDraft();
        }
        this._renderSidebar();
        this._renderRoomChips();
        this._updateTopbarState();
      },
    });

    const canvas = root.getElementById('stage');
    try {
      this._scene = createFloorPlanScene(canvas, this._controller.plan, {
        theme: this._theme,
        viewMode: this._viewMode,
        lowQuality: this._lowQuality,
        editable: this._mode === 'edit',
        onPick: (hit) => {
          if (this._mode === 'control') {
            if (hit?.kind === 'room') {
              this._focusRoom(hit.id);
            } else if (!hit) {
              this._focusRoom(null);
            }
            return;
          }
          if (hit?.kind === 'room' || hit?.kind === 'furniture') {
            this._controller.select({ kind: hit.kind, id: hit.id });
          } else {
            this._controller.select(null);
          }
        },
        onLightToggle: (id) => {
          this._toggleLight(id);
        },
        onMoveFurniture: ({ id, position }) => {
          if (this._mode !== 'edit') return;
          this._controller.moveFurniture(id, position);
        },
      });
    } catch (err) {
      console.warn('House Control Studio WebGL unavailable:', err);
      root.getElementById('webglFallback').hidden = false;
    }

    const panel = root.getElementById('panelRoot');
    const railMode = root.getElementById('railMode');
    const railKey = 'house-control:host-inset';
    const setRail = (hostInset) => {
      panel.classList.toggle('host-inset', hostInset);
      railMode.setAttribute('aria-pressed', String(hostInset));
      railMode.textContent = hostInset ? this._tr('侧栏：由系统预留', 'Rail: system') : this._tr('侧栏：自动', 'Rail: auto');
    };
    let manual = false;
    try { manual = localStorage.getItem(railKey) === 'true'; } catch {}
    setRail(manual);
    railMode.onclick = () => {
      manual = !manual;
      setRail(manual);
      try { localStorage.setItem(railKey, String(manual)); } catch {}
    };
    this._viewportWatch = watchViewport(this, panel, () => this._scene?.resize());
    this._wireTopbar();
    this._updateTopbarState();

    this._urlLocationHandler = () => this._applyUrlIntent();
    window.addEventListener('location-changed', this._urlLocationHandler);
    window.addEventListener('popstate', this._urlLocationHandler);

    await this._refreshPlanList(true, intent.planId);
    await this._subscribeEvents();
  }

  _setMode(nextMode) {
    const mode = nextMode === 'edit' && this._isAdmin() ? 'edit' : 'control';
    if (this._mode === mode && this.shadowRoot.getElementById('appShell')?.classList.contains(`mode-${mode}`)) {
      this._updateTopbarState();
      return;
    }
    this._mode = mode;
    const shell = this.shadowRoot.getElementById('appShell');
    if (shell) {
      shell.classList.toggle('mode-control', mode === 'control');
      shell.classList.toggle('mode-edit', mode === 'edit');
    }
    this._scene?.setEditable(mode === 'edit');
    if (mode === 'control') {
      this._controller?.select(null);
      this._scene?.setSelected(null);
    } else {
      this._renderSidebar();
    }
    this._updateTopbarState();
    this._renderLightDock();
    this._renderRoomChips();
    requestAnimationFrame(() => this._scene?.resize());
  }

  _updateTopbarState() {
    const r = this.shadowRoot;
    if (!r) return;
    const isEdit = this._mode === 'edit';
    const isAdmin = this._isAdmin();
    const canPublish = Boolean(this._activePlanId && this._hasDraft);

    const brandMode = r.getElementById('brandMode');
    if (brandMode) {
      brandMode.textContent = isEdit ? this._tr('编辑中', 'Editing') : '';
    }
    const draftIndicator = r.getElementById('draftIndicator');
    if (draftIndicator) {
      draftIndicator.hidden = isEdit || !canPublish || !isAdmin;
    }
    const newPlanBtn = r.getElementById('newPlanBtn');
    if (newPlanBtn) newPlanBtn.hidden = !isEdit;
    const lowQBtn = r.getElementById('lowQBtn');
    if (lowQBtn) lowQBtn.hidden = !isEdit;
    const copyPromptBtn = r.getElementById('copyPromptBtn');
    if (copyPromptBtn) copyPromptBtn.hidden = !isEdit;
    const livePill = r.getElementById('livePill');
    if (livePill) livePill.hidden = !isEdit;
    const enterEditBtn = r.getElementById('enterEditBtn');
    if (enterEditBtn) enterEditBtn.hidden = isEdit || !isAdmin;
    const donePublishBtn = r.getElementById('donePublishBtn');
    if (donePublishBtn) donePublishBtn.hidden = !(isEdit && canPublish);
    const exitEditBtn = r.getElementById('exitEditBtn');
    if (exitEditBtn) {
      exitEditBtn.hidden = !isEdit;
      exitEditBtn.textContent = canPublish
        ? this._tr('退出编辑', 'Exit')
        : this._tr('✓ 完成编辑', '✓ Done');
      exitEditBtn.classList.toggle('primary', !canPublish);
    }
  }

  _wireTopbar() {
    const r = this.shadowRoot;
    const more = r.getElementById('moreTools');
    const close = () => more.setAttribute('aria-expanded', 'false');
    more.onclick = () => more.setAttribute('aria-expanded', String(more.getAttribute('aria-expanded') !== 'true'));
    r.getElementById('appShell').addEventListener('click', (event) => {
      if (!more.contains(event.target)) close();
    });
    more.closest('.topbar').onkeydown = (event) => {
      if (event.key === 'Escape') { close(); more.focus(); }
    };
    const toggle = r.getElementById('lightsToggle');
    toggle.onclick = () => {
      const open = toggle.parentElement.classList.toggle('show-lights');
      toggle.setAttribute('aria-expanded', String(open));
      toggle.textContent = open ? this._tr('房间', 'Rooms') : this._tr('灯光', 'Lights');
    };
    r.getElementById('extraTools').prepend(r.getElementById('newPlanBtn'));
    r.getElementById('haMenuBtn').onclick = () => {
      this.dispatchEvent(new CustomEvent('hass-toggle-menu', { bubbles: true, composed: true }));
    };
    r.getElementById('planSelect').onchange = async (ev) => {
      const val = ev.target.value;
      if (val.startsWith('template:')) {
        const key = val.slice('template:'.length);
        const tpl = BUILTIN_TEMPLATES[key];
        if (tpl) {
          this._activePlanId = null;
          this._planSource = 'template';
          this._hasDraft = false;
          this._hasPublished = false;
          this._bindings = {};
          this._areaBindings = {};
          this._focusedRoomId = null;
          this._controller.setPlan(structuredClone(tpl.plan));
        }
        return;
      }
      await this._loadHAPlan(val);
    };
    r.getElementById('draftIndicator').onclick = () => this._setMode('edit');
    r.getElementById('enterEditBtn').onclick = () => this._setMode('edit');
    r.getElementById('exitEditBtn').onclick = () => this._setMode('control');
    r.getElementById('donePublishBtn').onclick = () => this._confirmPublish({ exitAfterPublish: true });
    r.getElementById('newPlanBtn').onclick = () => this._openNewPlanModal();
    r.getElementById('viewIsoBtn').onclick = () => this._setView('isometric');
    r.getElementById('viewTopBtn').onclick = () => this._setView('top');
    r.getElementById('resetCamBtn').onclick = () => {
      this._focusedRoomId = null;
      this._scene?.resetView();
      this._renderLightDock();
      this._renderRoomChips();
    };
    r.getElementById('lowQBtn').onclick = () => {
      this._lowQuality = !this._lowQuality;
      this._scene?.setLowQuality(this._lowQuality);
      r.getElementById('lowQBtn').classList.toggle('active', this._lowQuality);
    };
    r.querySelectorAll('[data-theme-btn]').forEach((btn) => {
      btn.onclick = () => this._setTheme(btn.dataset.themeBtn);
    });
    r.getElementById('copyPromptBtn').onclick = () => this._openAiPromptModal();
    r.querySelectorAll('[data-tab]').forEach((btn) => {
      btn.onclick = () => {
        this._tab = btn.dataset.tab;
        r.querySelectorAll('[data-tab]').forEach((b) => b.classList.toggle('active', b.dataset.tab === this._tab));
        this._renderSidebar();
      };
    });
  }

  _focusRoom(roomId) {
    this._focusedRoomId = roomId || null;
    this._scene?.focusRoom(this._focusedRoomId);
    this._renderRoomChips();
    this._renderLightDock();
  }

  _rebuildLightState() {
    if (!this._controller?.plan) return;
    this._lightPlan = prepare({ plan: this._controller.plan, bindings: this._bindings || {} });
    this._lightStore = makeStore(this._lightPlan);
    this._lightLastStates.clear();
    this._syncLights(true);
  }

  _syncLights(forceRender = false) {
    if (!this._lightPlan || !this._lightStore) return;
    const { links, demo, model } = this._lightPlan;
    const online = Boolean(this._hass && this._hass.connected !== false && this._hass.connection?.connected !== false);
    let changed = forceRender;

    for (const lamp of model.lights) {
      if (demo) {
        const st = this._lightStore.state.lights[lamp.id];
        if (st && forceRender) this._scene?.setLightState(lamp.id, st);
        continue;
      }
      if (!links.has(lamp.id)) continue;
      const entity = online ? this._hass?.states?.[links.get(lamp.id)] : undefined;
      if (forceRender || this._lightLastStates.get(lamp.id) !== entity) {
        this._lightLastStates.set(lamp.id, entity);
        const next = readLamp(entity);
        this._lightStore.update(lamp.id, next);
        this._scene?.setLightState(lamp.id, this._lightStore.state.lights[lamp.id]);
        changed = true;
      }
    }
    if (changed) this._renderLightDock();
  }

  async _toggleLight(anchorId, percent) {
    if (!this._lightPlan || !this._lightStore) return;
    if (this._lightPlan.demo || !this._lightPlan.links.has(anchorId)) {
      const lamp = this._lightStore.state.lights[anchorId];
      if (!lamp) return;
      this._lightStore.update(anchorId, percent === undefined ? { on: !lamp.on } : { brightness: percent / 100 });
      this._scene?.setLightState(anchorId, this._lightStore.state.lights[anchorId]);
      this._renderLightDock();
      return;
    }
    try {
      await command(this._hass, this._lightPlan.links, anchorId, percent);
    } catch (err) {
      this._toast(err?.message || this._tr('灯光控制失败，请检查设备权限', 'Light control failed'));
    }
  }

  _renderLightDock() {
    const dock = this.shadowRoot.getElementById('lightDock');
    if (!dock) return;
    if (this._mode !== 'control' || !this._lightPlan || !this._lightStore) {
      dock.hidden = true;
      return;
    }
    const { model, links, demo } = this._lightPlan;
    const floorId = this._scene?.floorId || model.levels[0]?.id;
    const visibleLights = visibleLamps(this._lightPlan, floorId, this._focusedRoomId);

    if (!visibleLights.length) {
      dock.hidden = true;
      return;
    }

    dock.hidden = false;
    dock.replaceChildren();

    const activeCount = visibleLights.filter((l) => this._lightStore.state.lights[l.id]?.on).length;
    const summary = document.createElement('span');
    summary.className = 'light-summary';
    summary.textContent = activeCount > 0
      ? this._tr(`${activeCount} 盏灯亮着`, `${activeCount} on`)
      : this._tr('未开灯', 'All off');
    dock.append(summary);

    for (const lamp of visibleLights) {
      const st = this._lightStore.state.lights[lamp.id];
      if (!st) continue;
      const dim = st.dimmable && (demo || links.get(lamp.id)?.startsWith('light.'));
      const pct = Math.max(1, Math.round((st.brightness ?? 1) * 100));
      const pill = document.createElement('div');
      pill.className = `light-pill${st.on ? ' on' : ''}${st.available ? '' : ' unavailable'}`;

      const stateText = !st.available
        ? this._tr('不可用', 'Unavailable')
        : (!st.on ? this._tr('已关闭', 'Off') : (dim ? `${pct}%` : this._tr('已打开', 'On')));

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'light-pill-btn';
      btn.disabled = !st.available;
      btn.innerHTML = `<span class="light-pill-icon">${glyph(lamp.type || 'bulb')}</span>
        <span class="light-pill-meta"><b>${esc(lamp.name || lamp.id)}</b><small>${esc(stateText)}</small></span>`;
      btn.onclick = () => this._toggleLight(lamp.id);
      pill.append(btn);

      if (dim && st.on && st.available) {
        const slider = document.createElement('input');
        slider.type = 'range';
        slider.min = '1';
        slider.max = '100';
        slider.value = String(pct);
        slider.setAttribute('aria-label', `${lamp.name || lamp.id} ${this._tr('亮度', 'brightness')}`);
        const metaSmall = btn.querySelector('small');
        slider.oninput = () => {
          if (metaSmall) metaSmall.textContent = `${slider.value}%`;
        };
        slider.onchange = () => this._toggleLight(lamp.id, slider.valueAsNumber);
        pill.append(slider);
      }

      dock.append(pill);
    }
  }

  _closeModal() {
    const backdrop = this.shadowRoot.getElementById('modalBackdrop');
    if (!backdrop) return;
    backdrop.hidden = true;
    backdrop.replaceChildren();
    if (this._modalEscHandler) {
      window.removeEventListener('keydown', this._modalEscHandler);
      this._modalEscHandler = null;
    }
  }

  _openModal(innerHtml) {
    const backdrop = this.shadowRoot.getElementById('modalBackdrop');
    if (!backdrop) return null;
    backdrop.innerHTML = `<div class="modal-card" role="dialog" aria-modal="true">${innerHtml}</div>`;
    backdrop.hidden = false;
    backdrop.onclick = (ev) => {
      if (ev.target === backdrop) this._closeModal();
    };
    if (this._modalEscHandler) window.removeEventListener('keydown', this._modalEscHandler);
    this._modalEscHandler = (ev) => {
      if (ev.key === 'Escape') this._closeModal();
    };
    window.addEventListener('keydown', this._modalEscHandler);
    const closeBtn = backdrop.querySelector('[data-modal-close]');
    if (closeBtn) closeBtn.onclick = () => this._closeModal();
    return backdrop;
  }

  async _copyText(text, textareaEl = null) {
    try {
      if (navigator.clipboard?.writeText && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch { /* fall through to execCommand fallback for plain HTTP HA instances */ }
    try {
      const target = textareaEl || document.createElement('textarea');
      if (!textareaEl) {
        target.value = text;
        target.setAttribute('readonly', '');
        target.style.cssText = 'position:fixed;top:-9999px;left:-9999px;opacity:0;';
        this.shadowRoot.appendChild(target);
      }
      target.focus();
      target.select();
      target.setSelectionRange(0, target.value.length);
      const ok = document.execCommand('copy');
      if (!textareaEl) target.remove();
      return Boolean(ok);
    } catch {
      return false;
    }
  }

  _buildAiPrompt() {
    const base = this._zh() ? HA_AI_PROMPT_ZH : HA_AI_PROMPT_EN;
    if (!this._activePlanId) return base;
    const targetNote = this._zh()
      ? `\n\n目标户型 ID：${this._activePlanId}（请直接更新或写入此草稿，无需新建其他 ID）。`
      : `\n\nTarget plan_id: ${this._activePlanId} (update this draft directly instead of creating another ID).`;
    return base + targetNote;
  }

  async _openAiPromptModal() {
    const text = this._buildAiPrompt();
    const copiedOnOpen = await this._copyText(text);
    const badge = copiedOnOpen
      ? `<span class="badge ok">✓ ${this._tr('已复制到剪贴板', 'Copied to clipboard')}</span>`
      : `<span class="badge">${this._tr('点击下方按钮复制', 'Click Copy below')}</span>`;
    const backdrop = this._openModal(`
      <div class="modal-head">
        <h2>${this._tr('AI 户型建模提示词', 'AI Floor Plan Modeling Prompt')}</h2>
        <div class="row">${badge}<button class="btn" data-modal-close type="button" aria-label="Close">✕</button></div>
      </div>
      <div class="modal-body">
        <ol class="guide-steps">
          <li>${this._tr('在 HA「设置 → 设备与服务」启用官方 <b>Model Context Protocol Server</b>，并勾选 <b>House Control 3D Floor Plan</b>。', 'Enable HA built-in <b>Model Context Protocol Server</b> and allow <b>House Control 3D Floor Plan</b>.')}</li>
          <li>${this._tr('把下方提示词和你的住宅户型平面图一起发给已连接 HA MCP 的视觉 AI（如 Claude / Cursor / Codex）。', 'Send this prompt with your floor plan image to a vision-capable AI client connected to HA MCP.')}</li>
          <li>${this._tr('保持当前页面打开即可实时看到 3D 成型；核对无误后点击「完成并发布」，再到「设备绑定」一键绑灯。', 'Keep this view open for live 3D sync; then click Publish and bind lights under Bindings.')}</li>
        </ol>
        <textarea class="prompt-area" id="aiPromptArea" spellcheck="false">${esc(text)}</textarea>
      </div>
      <div class="modal-foot">
        <button class="btn subtle" data-modal-close type="button">${this._tr('关闭', 'Close')}</button>
        <button class="btn primary" id="modalCopyBtn" type="button">${this._tr('一键复制提示词', 'Copy Prompt')}</button>
      </div>
    `);
    if (!backdrop) return;
    const area = backdrop.querySelector('#aiPromptArea');
    const copyBtn = backdrop.querySelector('#modalCopyBtn');
    if (copiedOnOpen) {
      this._toast(this._tr('已复制 AI 建模提示词！去发给连接 HA MCP 的 AI 吧', 'Copied AI modeling prompt!'));
    }
    copyBtn.onclick = async () => {
      const ok = await this._copyText(area.value, area);
      if (ok) {
        copyBtn.textContent = this._tr('✓ 已复制', '✓ Copied');
        this._toast(this._tr('已复制到剪贴板', 'Copied to clipboard'));
        setTimeout(() => { copyBtn.textContent = this._tr('一键复制提示词', 'Copy Prompt'); }, 1800);
      } else {
        area.focus();
        area.select();
        this._toast(this._tr('已全选，请按 Ctrl/Cmd+C 复制', 'Selected all — press Ctrl/Cmd+C'));
      }
    };
  }

  _openNewPlanModal() {
    const backdrop = this._openModal(`
      <div class="modal-head">
        <h2>${this._tr('新建 3D 户型', 'Create New Floor Plan')}</h2>
        <button class="btn" data-modal-close type="button" aria-label="Close">✕</button>
      </div>
      <div class="modal-body">
        <div class="field"><label>${this._tr('户型名称', 'Name')}</label><input class="ctrl" id="newPlanName" type="text" placeholder="${this._tr('例如：我的家 / 杭州湾', 'e.g. My Home')}" value="${this._tr('我的住宅', 'My Home')}"></div>
        <div class="field"><label>${this._tr('户型 ID', 'Plan ID')}</label><input class="ctrl" id="newPlanId" type="text" placeholder="my_home" value="my_home"></div>
        <div style="font-size:12px;color:var(--muted)">${this._tr('初始内容', 'Starting Content')}</div>
        <div class="radio-cards">
          <label class="radio-card">
            <input type="radio" name="planSeed" value="blank" checked>
            <div><b>${this._tr('空白草稿（推荐）', 'Blank Draft (Recommended)')}</b><small>${this._tr('等待 AI 根据你的户型图直接建模，不混入示例家具', 'Ready for AI modeling without sample rooms')}</small></div>
          </label>
          <label class="radio-card">
            <input type="radio" name="planSeed" value="sample">
            <div><b>${this._tr('100㎡ 示例模板', '100㎡ Sample')}</b><small>${this._tr('先体验 3D 编辑、主题切换与灯光绑定效果', 'Explore 3D editing and light bindings')}</small></div>
          </label>
        </div>
      </div>
      <div class="modal-foot">
        <button class="btn subtle" data-modal-close type="button">${this._tr('取消', 'Cancel')}</button>
        <button class="btn primary" id="confirmNewPlanBtn" type="button">${this._tr('创建草稿', 'Create Draft')}</button>
      </div>
    `);
    if (!backdrop) return;
    const nameIn = backdrop.querySelector('#newPlanName');
    const idIn = backdrop.querySelector('#newPlanId');
    const submitBtn = backdrop.querySelector('#confirmNewPlanBtn');
    idIn.focus();
    idIn.select();
    submitBtn.onclick = async () => {
      const planId = idIn.value.trim().toLowerCase().replace(/[^a-z0-9_.-]+/g, '_');
      const name = nameIn.value.trim() || planId;
      if (!planId) {
        this._toast(this._tr('请输入有效的户型 ID', 'Enter a valid plan ID'));
        return;
      }
      const seed = backdrop.querySelector('input[name="planSeed"]:checked')?.value || 'blank';
      submitBtn.disabled = true;
      try {
        if (seed === 'sample') {
          await this._hass.callWS({ type: 'house_control/plans/save_draft', plan_id: planId, plan: { ...structuredClone(sample100), id: planId, name } });
        } else {
          await this._hass.callWS({ type: 'house_control/plans/create', plan_id: planId, name, theme: this._theme });
        }
        this._closeModal();
        this._toast(this._tr(`已创建草稿 ${planId}`, `Created draft ${planId}`));
        await this._refreshPlanList(false);
        await this._loadHAPlan(planId);
        this._setMode('edit');
      } catch (err) {
        submitBtn.disabled = false;
        this._toast(err.message || 'Create failed');
      }
    };
  }

  _openConfirmModal({ title, message, confirmLabel, danger = false, onConfirm }) {
    const backdrop = this._openModal(`
      <div class="modal-head">
        <h2>${esc(title)}</h2>
        <button class="btn" data-modal-close type="button" aria-label="Close">✕</button>
      </div>
      <div class="modal-body">
        <p style="margin:0;font-size:13.5px;line-height:1.55;color:var(--text)">${esc(message)}</p>
      </div>
      <div class="modal-foot">
        <button class="btn subtle" data-modal-close type="button">${this._tr('取消', 'Cancel')}</button>
        <button class="btn ${danger ? 'danger subtle' : 'primary'}" id="modalConfirmOk" type="button">${esc(confirmLabel)}</button>
      </div>
    `);
    if (!backdrop) return;
    backdrop.querySelector('#modalConfirmOk').onclick = async () => {
      this._closeModal();
      await onConfirm();
    };
  }

  _confirmPublish({ exitAfterPublish = false } = {}) {
    if (!this._activePlanId || !this._hasDraft) return;
    this._openConfirmModal({
      title: this._tr('确认发布正式户型', 'Publish Floor Plan'),
      message: this._tr(
        `确认将草稿「${this._activePlanId}」发布为正式户型？发布后所有引用该户型的仪表盘卡片将自动同步更新。`,
        `Publish draft "${this._activePlanId}" live? All dashboard cards using this plan will auto-refresh.`,
      ),
      confirmLabel: this._tr('确认发布', 'Publish Live'),
      onConfirm: async () => {
        try {
          await this._hass.callWS({ type: 'house_control/plans/publish', plan_id: this._activePlanId, confirm: true });
          this._toast(this._tr('已正式发布！仪表盘卡片已同步更新', 'Published live!'));
          await this._refreshPlanList(false);
          await this._loadHAPlan(this._activePlanId, { keepCamera: true });
          if (exitAfterPublish) this._setMode('control');
        } catch (err) {
          this._toast(err.message || 'Publish failed');
        }
      },
    });
  }

  _setTheme(theme) {
    if (!THEMES.includes(theme)) return;
    this._theme = theme;
    this.shadowRoot.getElementById('panelRoot').dataset.theme = theme;
    this._scene?.setTheme(theme);
    this.shadowRoot.querySelectorAll('[data-theme-btn]').forEach((b) => b.classList.toggle('active', b.dataset.themeBtn === theme));
  }

  _setView(mode) {
    this._viewMode = mode;
    this._scene?.setViewMode(mode);
    this.shadowRoot.getElementById('viewIsoBtn').classList.toggle('active', mode === 'isometric');
    this.shadowRoot.getElementById('viewTopBtn').classList.toggle('active', mode === 'top');
  }

  async _subscribeEvents() {
    if (!this._hass?.connection?.subscribeEvents) return;
    try {
      this._unsubEvent = await this._hass.connection.subscribeEvents(async (ev) => {
        const pid = ev?.data?.plan_id;
        const action = ev?.data?.action;
        await this._refreshPlanList(false);
        if (pid && (!this._activePlanId || this._activePlanId === pid)) {
          await this._loadHAPlan(pid, { keepCamera: this._activePlanId === pid });
          this._toast(this._tr(`实时同步：${pid}（${action}）`, `Live update: ${pid} (${action})`));
        }
      }, 'house_control_plan_updated');
    } catch { /* ignore if connection unavailable */ }
  }

  async _refreshPlanList(autoLoadFirst = false, preferredPlanId = null) {
    try {
      const [plansRes, ctxRes] = await Promise.all([
        this._hass.callWS({ type: 'house_control/plans/list' }),
        this._hass.callWS({ type: 'house_control/ha_context' }),
      ]);
      this._plans = plansRes?.plans || [];
      this._haContext = ctxRes || { floors: [], areas: [], entities: [] };
    } catch {
      this._plans = [];
    }

    const sel = this.shadowRoot.getElementById('planSelect');
    sel.replaceChildren();
    for (const p of this._plans) {
      const tag = p.hasDraft ? (p.hasPublished ? ' [草稿]' : ' [新草稿]') : '';
      const fullName = `${p.name} (${p.id})${tag}`;
      const option = new Option(this._plans.length === 1 ? p.name || p.id : fullName, p.id);
      option.title = fullName;
      sel.add(option);
    }
    for (const [k, t] of Object.entries(BUILTIN_TEMPLATES)) {
      sel.add(new Option(t.label, `template:${k}`));
    }

    if (autoLoadFirst && preferredPlanId && this._plans.some((p) => p.id === preferredPlanId)) {
      await this._loadHAPlan(preferredPlanId);
    } else if (autoLoadFirst && this._plans.length > 0) {
      await this._loadHAPlan(this._plans[0].id);
    } else if (this._activePlanId && this._plans.some((p) => p.id === this._activePlanId)) {
      sel.value = this._activePlanId;
    } else if (autoLoadFirst) {
      sel.value = 'template:apt_100m2';
      this._controller.setPlan(structuredClone(sample100));
    }
    this._renderSidebar();
    this._renderRoomChips();
    this._updateTopbarState();
  }

  async _loadHAPlan(planId, { keepCamera = false } = {}) {
    try {
      const res = await this._hass.callWS({ type: 'house_control/plans/get', plan_id: planId, target: 'auto' });
      this._activePlanId = planId;
      this._planSource = res.source;
      this._hasDraft = Boolean(res.hasDraft);
      this._hasPublished = Boolean(res.hasPublished);
      this._bindings = res.bindings || {};
      this._areaBindings = res.areaBindings || {};
      this._suggestions = null;
      this._focusedRoomId = null;
      this.shadowRoot.getElementById('planSelect').value = planId;
      this._controller.setPlan(res.plan, { resetHistory: !keepCamera });
      if (keepCamera && this._scene) this._scene.setPlan(res.plan, { keepCamera: true });
      const revRes = await this._hass.callWS({ type: 'house_control/plans/revisions', plan_id: planId });
      this._revisions = revRes?.revisions || [];
      this._rebuildLightState();
      this._renderSidebar();
      this._renderRoomChips();
      this._updateTopbarState();
    } catch (err) {
      this._toast(err.message || `Failed to load ${planId}`);
    }
  }

  _scheduleAutoSaveDraft() {
    if (!this._activePlanId) return;
    if (this._saveTimer) clearTimeout(this._saveTimer);
    this._saveTimer = setTimeout(async () => {
      try {
        await this._hass.callWS({
          type: 'house_control/plans/save_draft',
          plan_id: this._activePlanId,
          plan: this._controller.plan,
        });
        this._hasDraft = true;
        this._planSource = 'draft';
        this._updateTopbarState();
        this._renderSidebar();
        this._toast(this._tr('修改已自动保存至草稿', 'Saved changes to draft'));
      } catch (err) {
        this._toast(err.message || 'Save failed');
      }
    }, 650);
  }

  _renderRoomChips() {
    const chips = this.shadowRoot.getElementById('roomChips');
    if (!chips || !this._controller) return;
    chips.replaceChildren();
    const isAllActive = this._mode === 'control'
      ? !this._focusedRoomId
      : !this._controller.selected;
    const allBtn = document.createElement('button');
    allBtn.className = 'btn' + (isAllActive ? ' active' : '');
    allBtn.textContent = this._tr('全部', 'All');
    allBtn.onclick = () => {
      this._focusedRoomId = null;
      this._scene?.focusRoom(null);
      if (this._mode === 'edit') this._controller.select(null);
      else {
        this._renderRoomChips();
        this._renderLightDock();
      }
    };
    chips.append(allBtn);

    const floor = this._controller.plan.floors?.[0];
    for (const r of floor?.rooms || []) {
      const active = this._mode === 'control'
        ? this._focusedRoomId === r.id
        : (this._controller.selected?.kind === 'room' && this._controller.selected.id === r.id);
      const btn = document.createElement('button');
      btn.className = 'btn' + (active ? ' active' : '');
      btn.textContent = r.name;
      btn.onclick = () => {
        if (this._mode === 'control') {
          this._focusRoom(r.id);
        } else {
          this._scene?.focusRoom(r.id);
          this._controller.select({ kind: 'room', id: r.id });
        }
      };
      chips.append(btn);
    }
  }

  _renderSidebar() {
    const body = this.shadowRoot.getElementById('tabBody');
    if (!body || !this._controller) return;
    if (this._tab === 'edit') this._renderEditTab(body);
    else if (this._tab === 'bindings') this._renderBindingsTab(body);
    else if (this._tab === 'revisions') this._renderRevisionsTab(body);
    else this._renderToolsTab(body);
  }

  _renderEditTab(body) {
    const val = this._controller.validation;
    const st = val.stats || { rooms: 0, walls: 0, furniture: 0, totalAreaM2: 0, sharedWalls: 0, openings: 0 };
    const sel = this._controller.findSelectedObject();
    const uncertain = this._controller.plan.metadata?.uncertainItems || [];
    const introHtml = `<div class="tab-intro">${this._tr('调整房间名称、地板材质、家具位置尺寸与比例，并查看校验结果。', 'Edit room names, floor materials, furniture placement/size, scale, and validation.')}</div>`;

    const draftSection = this._activePlanId
      ? (this._hasDraft
          ? `<div class="draft-banner">
              <div style="font-size:12.5px;font-weight:600">${this._tr('当前正在预览草稿 · 确认无误后发布到仪表盘', 'Viewing Draft · Confirm to publish live')}</div>
              <div class="row">
                <button class="btn primary" id="publishBtn">${this._tr('完成并发布', 'Publish')}</button>
                <button class="btn" id="repairBtn">${this._tr('自动修复', 'Repair')}</button>
                <button class="btn danger" id="discardBtn">${this._tr('放弃草稿', 'Discard')}</button>
              </div>
            </div>`
          : `<div class="row" style="justify-content:space-between">
              <span class="badge ok">${this._tr('已发布版本 Published', 'Published')}</span>
              <span style="font-size:11.5px;color:var(--muted)">plan_id: <code>${esc(this._activePlanId)}</code></span>
            </div>`)
      : `<div class="draft-banner">
          <div style="font-size:12px">${this._tr('当前为内置示例。点击上方「+ 新建」或直接让连接 HA MCP 的 AI 根据户型图生成你的住宅。', 'Viewing built-in sample. Click + New or ask your MCP AI client to model your home.')}</div>
        </div>`;

    let inspectorHtml = '';
    if (!sel) {
      inspectorHtml = `
        <h3>${this._tr('编辑模型', 'Edit Model')}</h3>
        <div style="color:var(--muted);font-size:12px">${this._tr('点击 3D 模型中的房间或家具即可编辑；拖动已选中的家具可在地面平移。', 'Click any room or furniture to edit; drag selected furniture on the floor.')}</div>
        <div class="field"><label>${this._tr('全屋地板', 'All Floors')}</label>
          <select class="ctrl" id="allFloorMat">
            ${Object.values(FLOOR_MATERIALS).map((m) => `<option value="${m.id}">${m.zh} (${m.name})</option>`).join('')}
          </select>
        </div>
        <div class="row"><button class="btn primary" id="applyAllFloorBtn">${this._tr('应用到所有房间', 'Apply to all rooms')}</button></div>
        <div class="field"><label>${this._tr('比例校准', 'Scale')}</label><input class="ctrl" id="scaleFactorIn" type="number" step="0.01" value="1.00" min="0.2" max="5"></div>
        <div class="row"><button class="btn" id="applyScaleBtn">${this._tr('按倍率校准比例', 'Calibrate scale')}</button></div>
      `;
    } else if (sel.kind === 'room') {
      const rm = sel.object;
      inspectorHtml = `
        <h3>${this._tr('房间', 'Room')} · ${esc(rm.id)}</h3>
        <div class="field"><label>${this._tr('名称', 'Name')}</label><input class="ctrl" id="roomNameIn" value="${esc(rm.name)}"></div>
        <div class="field"><label>${this._tr('地板', 'Floor')}</label>
          <select class="ctrl" id="roomMatIn">
            ${Object.values(FLOOR_MATERIALS).map((m) => `<option value="${m.id}" ${m.id === rm.floorMaterial ? 'selected' : ''}>${m.zh} (${m.name})</option>`).join('')}
          </select>
        </div>
        <div class="field"><label>${this._tr('墙面', 'Wall')}</label>
          <select class="ctrl" id="roomWallMatIn">
            ${Object.values(WALL_MATERIALS).map((m) => `<option value="${m.id}" ${m.id === (rm.wallMaterial || 'warm_white') ? 'selected' : ''}>${m.zh} (${m.name})</option>`).join('')}
          </select>
        </div>
        <div class="row">
          <button class="btn primary" id="saveRoomBtn">${this._tr('保存修改', 'Apply')}</button>
          <button class="btn danger" id="delObjBtn">${this._tr('删除房间', 'Delete')}</button>
        </div>
      `;
    } else if (sel.kind === 'furniture') {
      const f = sel.object;
      const d = f.dimensions || { width: 1, depth: 1, height: 0.8 };
      inspectorHtml = `
        <h3>${this._tr('家具', 'Furniture')} · ${esc(f.id)}</h3>
        <div class="grid-2">
          <label style="font-size:11px;color:var(--muted)">X (m)<input class="ctrl" id="fx" type="number" step="0.05" value="${f.position[0]}"></label>
          <label style="font-size:11px;color:var(--muted)">Z (m)<input class="ctrl" id="fz" type="number" step="0.05" value="${f.position[1]}"></label>
        </div>
        <div class="grid-3">
          <label style="font-size:11px;color:var(--muted)">W<input class="ctrl" id="fw" type="number" step="0.05" value="${d.width}"></label>
          <label style="font-size:11px;color:var(--muted)">D<input class="ctrl" id="fd" type="number" step="0.05" value="${d.depth}"></label>
          <label style="font-size:11px;color:var(--muted)">H<input class="ctrl" id="fh" type="number" step="0.05" value="${d.height}"></label>
        </div>
        <div class="field"><label>${this._tr('旋转', 'Rot')}</label><input class="ctrl" id="frot" type="number" step="15" value="${f.rotation ?? 0}"></div>
        <div class="row">
          <button class="btn" id="rotMinus">-90°</button>
          <button class="btn" id="rotPlus">+90°</button>
          <button class="btn primary" id="applyFurnBtn">${this._tr('应用', 'Apply')}</button>
          <button class="btn danger" id="delObjBtn">${this._tr('删除', 'Delete')}</button>
        </div>
      `;
    }

    const badge = val.valid ? `<span class="badge ok">✓ ${this._tr('校验通过', 'Valid')}</span>` : `<span class="badge err">${val.errorCount} Errors</span>`;
    const issuesHtml = [
      ...val.issues.map((i) => `<div class="issue ${i.severity}"><b>${esc(i.code)}</b>: ${esc(i.message)}<small>${esc(i.suggestion || '')}</small></div>`),
      ...uncertain.map((u) => `<div class="issue"><b>${this._tr('待确认', 'Uncertain')}</b>: ${esc(u.message)}</div>`),
    ].join('') || `<div class="issue">${this._tr('无几何或结构错误。', 'No validation issues.')}</div>`;

    body.innerHTML = `
      ${introHtml}
      ${draftSection}
      <section class="card">
        <h3>${this._tr('模型概览', 'Summary')}</h3>
        <div class="stats">
          <div class="stat"><b>${st.totalAreaM2}㎡</b><span>${this._tr('总面积', 'Area')}</span></div>
          <div class="stat"><b>${st.rooms}</b><span>${this._tr('房间', 'Rooms')}</span></div>
          <div class="stat"><b>${st.furniture}</b><span>${this._tr('家具', 'Items')}</span></div>
        </div>
        <div class="row">
          <button class="btn" id="undoBtn" ${this._controller.canUndo ? '' : 'disabled'}>${this._tr('撤销', 'Undo')}</button>
          <button class="btn" id="redoBtn" ${this._controller.canRedo ? '' : 'disabled'}>${this._tr('重做', 'Redo')}</button>
        </div>
      </section>
      <section class="card">${inspectorHtml}</section>
      <section class="card"><h3>${this._tr('校验与待确认', 'Validation')} ${badge}</h3><div class="issue-list">${issuesHtml}</div></section>
    `;

    body.querySelector('#undoBtn').onclick = () => this._controller.undo();
    body.querySelector('#redoBtn').onclick = () => this._controller.redo();
    if (body.querySelector('#publishBtn')) {
      body.querySelector('#publishBtn').onclick = () => this._confirmPublish({ exitAfterPublish: false });
    }
    if (body.querySelector('#repairBtn')) {
      body.querySelector('#repairBtn').onclick = () => {
        const res = this._controller.repair();
        this._toast(this._tr(`自动修复完成（${res.repairCount} 项）`, `Repaired ${res.repairCount} item(s)`));
      };
    }
    if (body.querySelector('#discardBtn')) {
      body.querySelector('#discardBtn').onclick = () => {
        this._openConfirmModal({
          title: this._tr('放弃未发布草稿', 'Discard Draft'),
          message: this._tr(
            `确认放弃「${this._activePlanId}」当前的未发布草稿？已发布的正式版本不会受影响。`,
            `Discard the active draft for "${this._activePlanId}"? Your published plan will not be affected.`,
          ),
          confirmLabel: this._tr('确认放弃', 'Discard'),
          danger: true,
          onConfirm: async () => {
            await this._hass.callWS({ type: 'house_control/plans/discard_draft', plan_id: this._activePlanId });
            this._toast(this._tr('草稿已放弃', 'Draft discarded'));
            await this._refreshPlanList(true);
          },
        });
      };
    }
    if (body.querySelector('#applyAllFloorBtn')) {
      body.querySelector('#applyAllFloorBtn').onclick = () => this._controller.setAllFloorMaterial(body.querySelector('#allFloorMat').value);
      body.querySelector('#applyScaleBtn').onclick = () => {
        const factor = parseFloat(body.querySelector('#scaleFactorIn').value);
        if (Number.isFinite(factor) && factor > 0 && factor !== 1) this._controller.calibrateScale({ factor });
      };
    }
    if (body.querySelector('#saveRoomBtn')) {
      body.querySelector('#saveRoomBtn').onclick = () => {
        this._controller.dispatch({
          op: 'update_room',
          roomId: sel.object.id,
          name: body.querySelector('#roomNameIn').value.trim() || sel.object.name,
          floorMaterial: body.querySelector('#roomMatIn').value,
          wallMaterial: body.querySelector('#roomWallMatIn').value,
        });
      };
      body.querySelector('#delObjBtn').onclick = () => this._controller.deleteSelected();
    }
    if (body.querySelector('#applyFurnBtn')) {
      body.querySelector('#rotMinus').onclick = () => this._controller.rotateFurniture(sel.object.id, { delta: -90 });
      body.querySelector('#rotPlus').onclick = () => this._controller.rotateFurniture(sel.object.id, { delta: 90 });
      body.querySelector('#applyFurnBtn').onclick = () => {
        this._controller.dispatch([
          { op: 'move_furniture', furnitureId: sel.object.id, position: [parseFloat(body.querySelector('#fx').value), parseFloat(body.querySelector('#fz').value)] },
          { op: 'resize_furniture', furnitureId: sel.object.id, dimensions: { width: parseFloat(body.querySelector('#fw').value), depth: parseFloat(body.querySelector('#fd').value), height: parseFloat(body.querySelector('#fh').value) } },
          { op: 'rotate_furniture', furnitureId: sel.object.id, rotation: parseFloat(body.querySelector('#frot').value) },
        ]);
      };
      body.querySelector('#delObjBtn').onclick = () => this._controller.deleteSelected();
    }
  }

  _renderBindingsTab(body) {
    const introHtml = `<div class="tab-intro">${this._tr('将户型中的房间与灯具锚点绑定到 Home Assistant 区域与真实灯光实体。', 'Link rooms and light anchors in your plan to real Home Assistant areas and light entities.')}</div>`;
    if (!this._activePlanId) {
      body.innerHTML = `${introHtml}<section class="card"><h3>${this._tr('设备绑定', 'HA Bindings')}</h3><p style="color:var(--muted);font-size:12.5px">${this._tr('请先选择或创建一个已保存的 HA 户型后再绑定 Home Assistant 区域与灯具。', 'Select or create a saved HA plan first.')}</p></section>`;
      return;
    }

    const lights = (this._haContext.entities || []).filter((e) => e.domain === 'light' || e.domain === 'switch');
    const areas = this._haContext.areas || [];
    const rooms = (this._controller.plan.floors || []).flatMap((f) => f.rooms || []);
    const anchors = (this._controller.plan.floors || []).flatMap((f) => (f.deviceAnchors || []).filter((a) => a.kind === 'light'));

    const roomRows = rooms.map((r) => {
      const current = this._areaBindings[r.id] || this._suggestions?.roomMatches?.find((m) => m.roomId === r.id)?.suggestedHaAreaId || '';
      return `<div class="bind-row">
        <b>${esc(r.name)} <small>(${esc(r.id)})</small></b>
        <select class="ctrl" data-area-room="${esc(r.id)}">
          <option value="">— ${this._tr('未绑定区域', 'Unassigned')} —</option>
          ${areas.map((a) => `<option value="${esc(a.area_id)}" ${a.area_id === current ? 'selected' : ''}>${esc(a.name)} (${esc(a.area_id)})</option>`).join('')}
        </select>
      </div>`;
    }).join('');

    const anchorRows = anchors.map((a) => {
      const current = this._bindings[a.id] || this._suggestions?.entitySuggestions?.find((s) => s.anchorId === a.id)?.entityId || '';
      return `<div class="bind-row">
        <b>${esc(a.name || a.id)} <small>(${esc(a.id)})</small></b>
        <select class="ctrl" data-entity-anchor="${esc(a.id)}">
          <option value="">— ${this._tr('未绑定灯具（演示）', 'Unbound')} —</option>
          ${lights.map((e) => `<option value="${esc(e.entity_id)}" ${e.entity_id === current ? 'selected' : ''}>${esc(e.name)} (${esc(e.entity_id)})</option>`).join('')}
        </select>
      </div>`;
    }).join('') || `<div style="color:var(--muted);font-size:12px">${this._tr('此户型暂无灯具锚点（可在 AI 对话中让 AI 添加各房间灯光锚点）。', 'No light anchors yet.')}</div>`;

    body.innerHTML = `
      ${introHtml}
      <section class="card">
        <h3>${this._tr('智能匹配建议', 'Auto-Match HA Registry')}</h3>
        <div style="font-size:12px;color:var(--muted)">${this._tr('绑定关系独立保存，AI 不会自动获取设备控制权，需你确认并保存后才生效。', 'Bindings are stored separately and only activate after you confirm and save.')}</div>
        <div class="row">
          <button class="btn" id="suggestBtn">${this._tr('自动匹配 HA 区域/灯具', 'Suggest Matches')}</button>
          <button class="btn primary" id="saveBindBtn">${this._tr('确认并保存绑定', 'Confirm & Save')}</button>
        </div>
      </section>
      <section class="card"><h3>${this._tr('灯具实体绑定', 'Light Entity Bindings')}</h3>${anchorRows}</section>
      <section class="card"><h3>${this._tr('房间 ↔ HA 区域映射', 'Room ↔ HA Area')}</h3>${roomRows}</section>
    `;

    body.querySelector('#suggestBtn').onclick = async () => {
      try {
        this._suggestions = await this._hass.callWS({ type: 'house_control/bindings/suggest', plan_id: this._activePlanId });
        this._toast(this._tr('已生成中英文匹配建议，请核对后点「确认并保存绑定」', 'Suggestions generated! Review and click Confirm & Save.'));
        this._renderBindingsTab(body);
      } catch (err) {
        this._toast(err.message || 'Suggest failed');
      }
    };

    body.querySelector('#saveBindBtn').onclick = async () => {
      const area_bindings = {};
      const entity_bindings = {};
      body.querySelectorAll('[data-area-room]').forEach((el) => {
        if (el.value) area_bindings[el.dataset.areaRoom] = el.value;
      });
      body.querySelectorAll('[data-entity-anchor]').forEach((el) => {
        if (el.value) entity_bindings[el.dataset.entityAnchor] = el.value;
      });
      try {
        await this._hass.callWS({ type: 'house_control/bindings/save', plan_id: this._activePlanId, area_bindings, entity_bindings });
        this._areaBindings = area_bindings;
        this._bindings = entity_bindings;
        this._rebuildLightState();
        this._toast(this._tr('绑定已保存！仪表盘卡片将自动同步', 'Bindings saved!'));
      } catch (err) {
        this._toast(err.message || 'Save bindings failed');
      }
    };
  }

  _renderRevisionsTab(body) {
    const introHtml = `<div class="tab-intro">${this._tr('查看已发布的历史快照，可随时将任意旧版本恢复到草稿重新编辑。', 'Browse saved snapshots and restore any previous revision back to draft.')}</div>`;
    if (!this._activePlanId) {
      body.innerHTML = `${introHtml}<section class="card"><h3>${this._tr('历史版本', 'Revisions')}</h3><p style="color:var(--muted);font-size:12px">${this._tr('请先选择一个已保存的户型。', 'Select a saved plan first.')}</p></section>`;
      return;
    }
    const rows = this._revisions.map((rev) => `
      <div class="rev-row">
        <div><b>${esc(rev.revisionId)}</b> · r${rev.planRevision}<div style="font-size:11px;color:var(--muted)">${esc(rev.reason)} · ${esc((rev.createdAt || '').slice(0, 19).replace('T', ' '))}</div></div>
        <button class="btn" data-restore="${esc(rev.revisionId)}">${this._tr('恢复', 'Restore')}</button>
      </div>
    `).join('') || `<div style="color:var(--muted);font-size:12px">${this._tr('暂无历史快照。', 'No revisions yet.')}</div>`;

    body.innerHTML = `${introHtml}<section class="card"><h3>${this._tr('版本历史与回滚', 'Revision History')}</h3>${rows}</section>`;
    body.querySelectorAll('[data-restore]').forEach((btn) => {
      btn.onclick = async () => {
        const revId = btn.dataset.restore;
        await this._hass.callWS({ type: 'house_control/plans/restore', plan_id: this._activePlanId, revision_id: revId });
        this._toast(this._tr(`已将 ${revId} 恢复为草稿`, `Restored ${revId} to draft`));
        await this._loadHAPlan(this._activePlanId, { keepCamera: true });
      };
    });
  }

  _renderToolsTab(body) {
    const introHtml = `<div class="tab-intro">${this._tr('在本地叠加原户型图核对尺寸比例，或导入导出 JSON / YAML 户型文件。', 'Overlay your original floor plan locally to verify proportions, or import/export JSON & YAML.')}</div>`;
    body.innerHTML = `
      ${introHtml}
      <section class="card">
        <h3>${this._tr('原户型图叠层核对（仅本地）', 'Local Floor Plan Underlay')}</h3>
        <div style="font-size:12px;color:var(--muted)">${this._tr('在俯视图下叠加你的原户型图片核对尺寸与墙体。图片仅保留在浏览器内存，绝不上传服务器。', 'Overlay your original floor plan image in Top View to verify accuracy. Stays 100% local in browser memory.')}</div>
        <div class="row">
          <button class="btn" id="pickUnderlayBtn">${this._tr('选择户型图片', 'Pick Image')}</button>
          <button class="btn danger" id="clearUnderlayBtn" ${this._underlayUrl ? '' : 'disabled'}>${this._tr('清除底图', 'Clear')}</button>
          <input type="file" id="underlayInput" accept="image/*" hidden>
        </div>
        <div class="field"><label>${this._tr('透明度', 'Opacity')}</label><input type="range" id="underlayOp" min="0.05" max="0.85" step="0.05" value="${this._underlayOpacity}"></div>
        <div class="field"><label>${this._tr('缩放', 'Scale')}</label><input type="range" id="underlaySc" min="0.4" max="2.0" step="0.02" value="${this._underlayScale}"></div>
      </section>
      <section class="card">
        <h3>${this._tr('JSON / YAML 导入与导出', 'Import / Export')}</h3>
        <div class="row">
          <button class="btn" id="importBtn">${this._tr('导入到草稿', 'Import')}</button>
          <button class="btn" id="exportJsonBtn">${this._tr('导出 JSON', 'Export JSON')}</button>
          <button class="btn" id="exportYamlBtn">${this._tr('导出 YAML', 'Export YAML')}</button>
          <input type="file" id="planFileInput" accept=".json,.yaml,.yml" hidden>
        </div>
      </section>
    `;

    const applyUnderlayStyle = () => {
      const layer = this.shadowRoot.getElementById('underlayLayer');
      const img = this.shadowRoot.getElementById('underlayImg');
      if (!this._underlayUrl) { layer.hidden = true; return; }
      layer.hidden = false;
      img.src = this._underlayUrl;
      img.style.opacity = String(this._underlayOpacity);
      img.style.transform = `scale(${this._underlayScale})`;
    };

    const uIn = body.querySelector('#underlayInput');
    body.querySelector('#pickUnderlayBtn').onclick = () => uIn.click();
    uIn.onchange = () => {
      const f = uIn.files?.[0];
      if (!f) return;
      if (this._underlayUrl) URL.revokeObjectURL(this._underlayUrl);
      this._underlayUrl = URL.createObjectURL(f);
      this._setView('top');
      applyUnderlayStyle();
      this._renderToolsTab(body);
    };
    body.querySelector('#clearUnderlayBtn').onclick = () => {
      if (this._underlayUrl) URL.revokeObjectURL(this._underlayUrl);
      this._underlayUrl = null;
      applyUnderlayStyle();
      this._renderToolsTab(body);
    };
    body.querySelector('#underlayOp').oninput = (ev) => {
      this._underlayOpacity = parseFloat(ev.target.value);
      applyUnderlayStyle();
    };
    body.querySelector('#underlaySc').oninput = (ev) => {
      this._underlayScale = parseFloat(ev.target.value);
      applyUnderlayStyle();
    };

    const fIn = body.querySelector('#planFileInput');
    body.querySelector('#importBtn').onclick = () => fIn.click();
    fIn.onchange = async () => {
      const f = fIn.files?.[0];
      if (!f) return;
      try {
        const { plan } = parsePlanAuto(await f.text());
        const targetId = this._activePlanId || plan.id || 'imported_home';
        await this._hass.callWS({ type: 'house_control/plans/save_draft', plan_id: targetId, plan: { ...plan, id: targetId } });
        this._toast(this._tr(`已安全导入到草稿 ${targetId}`, `Imported draft ${targetId}`));
        await this._refreshPlanList(false);
        await this._loadHAPlan(targetId);
      } catch (err) {
        this._toast(err.message || 'Import failed');
      }
      fIn.value = '';
    };
    body.querySelector('#exportJsonBtn').onclick = () => downloadText(`${this._controller.plan.id}.json`, exportPlanJSON(this._controller.plan));
    body.querySelector('#exportYamlBtn').onclick = () => downloadText(`${this._controller.plan.id}.yaml`, exportPlanYAML(this._controller.plan));
  }
}

if (!customElements.get('house-control-panel')) {
  customElements.define('house-control-panel', HouseControlPanel);
}
