/**
 * Native Home Assistant Sidebar Panel (`<house-control-panel>`).
 *
 * Registered via `panel_custom.async_register_panel` inside `custom_components/house_control`.
 * Delivers an all-in-one, zero-YAML Path-A workflow inside Home Assistant:
 *  - Live 3D WebGL2 preview with real-time auto-refresh on `house_control_plan_updated` events
 *    whenever an AI client edits a draft via Home Assistant's built-in MCP Server / Assist.
 *  - Draft / Publish confirmation gate, Undo, Discard, Auto-Repair, and Revision Restore.
 *  - Lightweight correction UI (room rename/floor material, furniture drag/move/resize/rotate/delete, scale calibration).
 *  - One-click bilingual HA Area & Entity binding matcher + confirmation UI (no manual YAML!).
 *  - Local-only semi-transparent floor plan image underlay for visual top-view cross-checking.
 *  - One-click Copy AI Prompt tailored for Home Assistant's built-in MCP Server.
 */

import studioCss from './studio.css';
import { FLOOR_MATERIALS, THEMES } from '../model/constants.js';
import { exportPlanJSON } from '../importers/json.js';
import { exportPlanYAML, parsePlanAuto } from '../importers/yaml.js';
import { createFloorPlanScene } from '../renderer/scene.js';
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
6. 向我汇报房间面积与待确认项；我会在 Home Assistant 左侧边栏的 House Control 工作室里实时查看 3D 效果，待我确认后再调用 house_control__publish_plan(confirm=true) 正式发布。`;

const HA_AI_PROMPT_EN = `Analyze my uploaded residential floor plan image and build a 3D floor plan draft using Home Assistant's House Control tools (house_control__*):

1. Call house_control__get_guide first to read the coordinate rules, furniture catalog, and my Home Assistant's real floors, areas, and entities.
2. Determine orientation and scale (if no dimension labels exist, preserve visual proportions, set metadata.estimatedDimensions = true, and ask me for one known wall length afterward to run calibrate_scale).
3. Call house_control__create_plan, then batch rooms (adjacent rooms share exact boundary coordinates), openings, and essential minimalist furniture via house_control__apply_operations (no invented clutter).
4. Call house_control__validate_plan (and house_control__repair_plan if needed) until there are 0 errors.
5. Call house_control__get_top_view and house_control__get_isometric_view to verify layout and proportions.
6. Summarize room areas and uncertain items. I will inspect the live 3D draft in Home Assistant's House Control sidebar Studio and confirm before you call house_control__publish_plan(confirm=true).`;

const PANEL_EXTRA_CSS = `
:host {
  display: block;
  height: 100%;
  width: 100%;
  overflow: hidden;
  color: var(--text);
}
.panel-root {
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
.live-dot { width: 7px; height: 7px; border-radius: 50%; background: var(--ok); display: inline-block; flex-shrink: 0; }
.live-pill { display: inline-flex; align-items: center; gap: 5px; font-size: 11.5px; color: var(--muted); padding: 4px 8px; white-space: nowrap; }
.toast { position: absolute; bottom: 64px; left: 50%; transform: translateX(-50%); z-index: 20; background: var(--text); color: var(--bg); padding: 7px 14px; border-radius: 99px; font-size: 12.5px; box-shadow: 0 8px 24px rgba(0,0,0,0.22); pointer-events: none; transition: opacity 200ms; }
.underlay-layer { position: absolute; inset: 0; display: grid; place-items: center; pointer-events: none; z-index: 2; overflow: hidden; }
.underlay-layer img { max-width: 82%; max-height: 82%; object-fit: contain; transform-origin: center; }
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
  .app { grid-template-columns: 1fr; grid-template-rows: 54% 46%; }
  .menu-btn { display: inline-flex; }
  .radio-cards { grid-template-columns: 1fr; }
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
    this._tab = 'edit'; // 'edit' | 'bindings' | 'revisions' | 'tools'
    this._theme = 'natural';
    this._viewMode = 'isometric';
    this._lowQuality = false;
    this._underlayUrl = null;
    this._underlayOpacity = 0.35;
    this._underlayScale = 1.0;
    this._saveTimer = null;
    this._toastTimer = null;
    this._initialized = false;
  }

  set hass(hass) {
    const first = !this._hass;
    this._hass = hass;
    if (first && this.isConnected) this._boot();
  }

  connectedCallback() {
    if (this._hass && !this._initialized) this._boot();
  }

  disconnectedCallback() {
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
    const root = this.shadowRoot;
    root.innerHTML = `<style>${studioCss}\n${PANEL_EXTRA_CSS}</style>
    <div class="panel-root" id="panelRoot" data-theme="natural">
      <div class="app">
        <main class="viewport">
          <div class="topbar">
            <div class="pill-group">
              <button class="btn menu-btn" id="haMenuBtn" type="button" aria-label="Menu">☰</button>
              <div class="brand">House Control <small>Studio</small></div>
              <select class="ctrl" id="planSelect" aria-label="Plan"></select>
              <button class="btn" id="newPlanBtn" type="button">+ ${this._tr('新建', 'New')}</button>
            </div>
            <div class="pill-group">
              <button class="btn active" id="viewIsoBtn" type="button">${this._tr('3D 斜俯视', '3D')}</button>
              <button class="btn" id="viewTopBtn" type="button">${this._tr('俯视图', 'Top')}</button>
              <button class="btn" id="resetCamBtn" type="button">${this._tr('重置', 'Reset')}</button>
            </div>
            <div class="pill-group">
              <button class="btn active" data-theme-btn="natural" type="button">${this._tr('自然', 'Natural')}</button>
              <button class="btn" data-theme-btn="architectural" type="button">${this._tr('纯白', 'White')}</button>
              <button class="btn" data-theme-btn="night" type="button">${this._tr('夜间', 'Night')}</button>
              <button class="btn" id="lowQBtn" type="button">${this._tr('省电', 'Low-Q')}</button>
              <button class="btn primary" id="copyPromptBtn" type="button">${this._tr('复制 AI 提示词', 'Copy AI Prompt')}</button>
              <span class="live-pill"><span class="live-dot"></span>${this._tr('实时同步', 'Live')}</span>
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

          <div class="room-bar">
            <div class="room-chips" id="roomChips"></div>
          </div>
        </main>

        <aside class="sidebar">
          <div class="tabs" id="tabBar">
            <button class="btn active" data-tab="edit" type="button">${this._tr('校正', 'Edit')}</button>
            <button class="btn" data-tab="bindings" type="button">${this._tr('设备绑定', 'Bindings')}</button>
            <button class="btn" data-tab="revisions" type="button">${this._tr('版本', 'History')}</button>
            <button class="btn" data-tab="tools" type="button">${this._tr('底图/导入', 'Tools')}</button>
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
        }
        if (this._scene) this._scene.setSelected(selected);
        if (reason === 'mutate' || reason === 'undo' || reason === 'redo') {
          this._scheduleAutoSaveDraft();
        }
        this._renderSidebar();
        this._renderRoomChips();
      },
    });

    const canvas = root.getElementById('stage');
    try {
      this._scene = createFloorPlanScene(canvas, this._controller.plan, {
        theme: this._theme,
        viewMode: this._viewMode,
        lowQuality: this._lowQuality,
        editable: true,
        onPick: (hit) => {
          if (hit?.kind === 'room' || hit?.kind === 'furniture') {
            this._controller.select({ kind: hit.kind, id: hit.id });
          } else {
            this._controller.select(null);
          }
        },
        onMoveFurniture: ({ id, position }) => {
          this._controller.moveFurniture(id, position);
        },
      });
    } catch (err) {
      console.warn('House Control Studio WebGL unavailable:', err);
      root.getElementById('webglFallback').hidden = false;
    }

    this._wireTopbar();
    await this._refreshPlanList(true);
    await this._subscribeEvents();
  }

  _wireTopbar() {
    const r = this.shadowRoot;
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
          this._controller.setPlan(structuredClone(tpl.plan));
        }
        return;
      }
      await this._loadHAPlan(val);
    };
    r.getElementById('newPlanBtn').onclick = () => this._openNewPlanModal();
    r.getElementById('viewIsoBtn').onclick = () => this._setView('isometric');
    r.getElementById('viewTopBtn').onclick = () => this._setView('top');
    r.getElementById('resetCamBtn').onclick = () => this._scene?.resetView();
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
          <li>${this._tr('保持当前工作台打开即可实时看到 3D 成型；核对无误后在「校正」点「确认发布」，再到「设备绑定」一键绑灯。', 'Keep this Studio open for live 3D sync; then Publish under Edit and bind lights under Bindings.')}</li>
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

  async _refreshPlanList(autoLoadFirst = false) {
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
      sel.add(new Option(`${p.name} (${p.id})${tag}`, p.id));
    }
    for (const [k, t] of Object.entries(BUILTIN_TEMPLATES)) {
      sel.add(new Option(t.label, `template:${k}`));
    }

    if (autoLoadFirst && this._plans.length > 0) {
      await this._loadHAPlan(this._plans[0].id);
    } else if (this._activePlanId && this._plans.some((p) => p.id === this._activePlanId)) {
      sel.value = this._activePlanId;
    } else if (autoLoadFirst) {
      sel.value = 'template:apt_100m2';
      this._controller.setPlan(structuredClone(sample100));
    }
    this._renderSidebar();
    this._renderRoomChips();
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
      this.shadowRoot.getElementById('planSelect').value = planId;
      this._controller.setPlan(res.plan, { resetHistory: !keepCamera });
      if (keepCamera && this._scene) this._scene.setPlan(res.plan, { keepCamera: true });
      const revRes = await this._hass.callWS({ type: 'house_control/plans/revisions', plan_id: planId });
      this._revisions = revRes?.revisions || [];
      this._renderSidebar();
      this._renderRoomChips();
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
    const allBtn = document.createElement('button');
    allBtn.className = 'btn';
    allBtn.textContent = this._tr('全部', 'All');
    allBtn.onclick = () => { this._scene?.focusRoom(null); this._controller.select(null); };
    chips.append(allBtn);

    const floor = this._controller.plan.floors?.[0];
    for (const r of floor?.rooms || []) {
      const btn = document.createElement('button');
      btn.className = 'btn' + (this._controller.selected?.kind === 'room' && this._controller.selected.id === r.id ? ' active' : '');
      btn.textContent = r.name;
      btn.onclick = () => {
        this._scene?.focusRoom(r.id);
        this._controller.select({ kind: 'room', id: r.id });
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

    const draftSection = this._activePlanId
      ? (this._hasDraft
          ? `<div class="draft-banner">
              <div style="font-size:12.5px;font-weight:600">${this._tr('当前正在预览草稿 · 确认无误后发布到仪表盘', 'Viewing Draft · Confirm to publish live')}</div>
              <div class="row">
                <button class="btn primary" id="publishBtn">${this._tr('确认发布', 'Publish')}</button>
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
        <h3>${this._tr('轻量校正', 'Lightweight Correction')}</h3>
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
      body.querySelector('#publishBtn').onclick = () => {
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
            } catch (err) {
              this._toast(err.message || 'Publish failed');
            }
          },
        });
      };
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
    if (!this._activePlanId) {
      body.innerHTML = `<section class="card"><h3>${this._tr('设备绑定', 'HA Bindings')}</h3><p style="color:var(--muted);font-size:12.5px">${this._tr('请先选择或创建一个已保存的 HA 户型后再绑定 Home Assistant 区域与灯具。', 'Select or create a saved HA plan first.')}</p></section>`;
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
        this._toast(this._tr('绑定已保存！仪表盘卡片将自动同步', 'Bindings saved!'));
      } catch (err) {
        this._toast(err.message || 'Save bindings failed');
      }
    };
  }

  _renderRevisionsTab(body) {
    if (!this._activePlanId) {
      body.innerHTML = `<section class="card"><h3>${this._tr('历史版本', 'Revisions')}</h3><p style="color:var(--muted);font-size:12px">${this._tr('请先选择一个已保存的户型。', 'Select a saved plan first.')}</p></section>`;
      return;
    }
    const rows = this._revisions.map((rev) => `
      <div class="rev-row">
        <div><b>${esc(rev.revisionId)}</b> · r${rev.planRevision}<div style="font-size:11px;color:var(--muted)">${esc(rev.reason)} · ${esc((rev.createdAt || '').slice(0, 19).replace('T', ' '))}</div></div>
        <button class="btn" data-restore="${esc(rev.revisionId)}">${this._tr('恢复', 'Restore')}</button>
      </div>
    `).join('') || `<div style="color:var(--muted);font-size:12px">${this._tr('暂无历史快照。', 'No revisions yet.')}</div>`;

    body.innerHTML = `<section class="card"><h3>${this._tr('版本历史与回滚', 'Revision History')}</h3>${rows}</section>`;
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
    body.innerHTML = `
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
