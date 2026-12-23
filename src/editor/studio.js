/**
 * Standalone Interactive 3D Floor Plan Studio & Lightweight Correction UI.
 * Works completely offline in any browser (desktop, iPad, iPhone Safari) without Home Assistant.
 * Also exposes `window.__HOUSE_STUDIO__` for deterministic screenshot capture and automated testing.
 */

import { FLOOR_MATERIALS, THEMES } from '../model/constants.js';
import { exportPlanJSON, parsePlanJSON } from '../importers/json.js';
import { exportPlanYAML, parsePlanAuto } from '../importers/yaml.js';
import { createFloorPlanScene } from '../renderer/scene.js';
import { CorrectionController } from './correction.js';

const SAMPLES = [
  { id: 'apt_50m2', label: '50㎡ 一室一厅 · 1BR', url: './examples/plans/apt_50m2.json' },
  { id: 'apt_100m2', label: '100㎡ 三室两厅 · 3BR', url: './examples/plans/apt_100m2.json' },
  { id: 'apt_160m2', label: '160㎡ 不规则大户型 · Irregular', url: './examples/plans/apt_160m2.json' },
];

const FALLBACK_PLAN = {
  schemaVersion: '1.0',
  id: 'default_studio',
  name: 'Minimalist Studio',
  units: 'm',
  theme: 'natural',
  floors: [{
    id: 'floor_1',
    name: '一层',
    height: 2.8,
    rooms: [
      { id: 'living', name: '客厅', type: 'living_room', polygon: [[0, 0], [5.2, 0], [5.2, 4.2], [0, 4.2]], floorMaterial: 'light_oak' },
      { id: 'bedroom', name: '主卧', type: 'master_bedroom', polygon: [[5.2, 0], [8.8, 0], [8.8, 4.2], [5.2, 4.2]], floorMaterial: 'light_oak' },
    ],
    walls: [],
    openings: [
      { id: 'door_1', kind: 'door', subtype: 'single', from: [5.2, 1.5], to: [5.2, 2.4], height: 2.1 },
      { id: 'win_1', kind: 'window', subtype: 'floor_to_ceiling', from: [1.0, 0], to: [4.2, 0], sillHeight: 0.15, height: 2.35 },
    ],
    furniture: [
      { id: 'sofa_1', type: 'sofa', roomId: 'living', position: [2.6, 3.3], rotation: 180 },
      { id: 'table_1', type: 'coffee_table', roomId: 'living', position: [2.6, 2.2], rotation: 0 },
      { id: 'bed_1', type: 'double_bed', roomId: 'bedroom', position: [7.0, 1.4], rotation: 0 },
    ],
    deviceAnchors: [],
  }],
};

export async function bootStudio() {
  const qs = new URLSearchParams(location.search);
  const initialSample = qs.get('plan') || 'apt_100m2';
  const initialTheme = THEMES.includes(qs.get('theme')) ? qs.get('theme') : 'natural';
  const initialView = qs.get('view') === 'top' ? 'top' : 'isometric';
  const initialLowQuality = qs.get('lowQuality') === '1';

  const canvas = document.getElementById('stage');
  const sampleSel = document.getElementById('sampleSelect');
  const floorSel = document.getElementById('floorSelect');
  const roomChips = document.getElementById('roomChips');
  const inspectorEl = document.getElementById('inspector');
  const validationEl = document.getElementById('validationPanel');
  const statsEl = document.getElementById('statsPanel');
  const fileInput = document.getElementById('fileInput');
  const undoBtn = document.getElementById('undoBtn');
  const redoBtn = document.getElementById('redoBtn');
  const repairBtn = document.getElementById('repairBtn');
  const viewIsoBtn = document.getElementById('viewIsoBtn');
  const viewTopBtn = document.getElementById('viewTopBtn');
  const lowQBtn = document.getElementById('lowQBtn');
  const fallbackEl = document.getElementById('webglFallback');

  for (const s of SAMPLES) {
    sampleSel.add(new Option(s.label, s.id));
  }
  sampleSel.value = SAMPLES.some((s) => s.id === initialSample) ? initialSample : SAMPLES[0].id;

  async function fetchSample(id) {
    const entry = SAMPLES.find((s) => s.id === id);
    if (!entry) return FALLBACK_PLAN;
    try {
      const res = await fetch(entry.url);
      if (!res.ok) return FALLBACK_PLAN;
      const text = await res.text();
      return parsePlanJSON(text).plan;
    } catch {
      return FALLBACK_PLAN;
    }
  }

  let currentPlan = await fetchSample(sampleSel.value);
  let scene = null;
  let currentTheme = initialTheme;
  let currentView = initialView;
  let lowQuality = initialLowQuality;

  document.body.dataset.theme = currentTheme;

  const controller = new CorrectionController(currentPlan, {
    onChange: ({ reason, plan, selected }) => {
      if (scene && (reason === 'mutate' || reason === 'undo' || reason === 'redo' || reason === 'load')) {
        scene.setPlan(plan, { keepCamera: reason !== 'load' });
      }
      if (scene) scene.setSelected(selected);
      renderUI();
    },
  });

  try {
    scene = createFloorPlanScene(canvas, controller.plan, {
      theme: currentTheme,
      viewMode: currentView,
      lowQuality,
      preserveDrawingBuffer: true,
      editable: true,
      onPick: (hit) => {
        if (hit?.kind === 'room' || hit?.kind === 'furniture') {
          controller.select({ kind: hit.kind, id: hit.id });
        } else {
          controller.select(null);
        }
      },
      onMoveFurniture: ({ id, position }) => {
        controller.moveFurniture(id, position);
      },
      onFloorChange: () => renderUI(),
    });
  } catch (err) {
    console.warn('WebGL unavailable:', err);
    if (fallbackEl) fallbackEl.hidden = false;
  }

  function applyTheme(t) {
    currentTheme = t;
    document.body.dataset.theme = t;
    scene?.setTheme(t);
    document.querySelectorAll('[data-theme-btn]').forEach((b) => {
      b.classList.toggle('active', b.dataset.themeBtn === t);
    });
  }

  function applyView(v, instant = false) {
    currentView = v;
    scene?.setViewMode(v, { instant });
    viewIsoBtn.classList.toggle('active', v === 'isometric');
    viewTopBtn.classList.toggle('active', v === 'top');
  }

  function renderUI() {
    const plan = controller.plan;
    const val = controller.validation;
    const norm = val.normalized;

    undoBtn.disabled = !controller.canUndo;
    redoBtn.disabled = !controller.canRedo;
    lowQBtn.classList.toggle('active', lowQuality);

    // Floors selector
    floorSel.replaceChildren();
    for (const f of plan.floors || []) {
      floorSel.add(new Option(f.name || f.id, f.id));
    }
    floorSel.hidden = (plan.floors || []).length < 2;
    if (scene?.floorId) floorSel.value = scene.floorId;

    // Room focus chips
    const activeFloor = (norm?.floors || plan.floors || []).find((f) => f.id === (scene?.floorId || plan.floors[0]?.id)) || plan.floors[0];
    roomChips.replaceChildren();
    const allBtn = document.createElement('button');
    allBtn.className = 'btn';
    allBtn.textContent = '全部 All';
    allBtn.onclick = () => { scene?.focusRoom(null); controller.select(null); };
    roomChips.append(allBtn);

    for (const r of activeFloor?.rooms || []) {
      const btn = document.createElement('button');
      btn.className = 'btn' + (controller.selected?.kind === 'room' && controller.selected.id === r.id ? ' active' : '');
      btn.textContent = r.name;
      btn.onclick = () => {
        scene?.focusRoom(r.id);
        controller.select({ kind: 'room', id: r.id });
      };
      roomChips.append(btn);
    }

    // Stats
    const st = val.stats || { rooms: 0, walls: 0, furniture: 0, totalAreaM2: 0, sharedWalls: 0, openings: 0 };
    statsEl.innerHTML = `
      <div class="stat"><b>${st.totalAreaM2}㎡</b><span>总面积 Area</span></div>
      <div class="stat"><b>${st.rooms}</b><span>房间 Rooms</span></div>
      <div class="stat"><b>${st.furniture}</b><span>家具 Items</span></div>
      <div class="stat"><b>${st.walls}</b><span>墙体 Walls</span></div>
      <div class="stat"><b>${st.sharedWalls}</b><span>共享墙 Shared</span></div>
      <div class="stat"><b>${st.openings}</b><span>门窗 Openings</span></div>
    `;

    // Validation & uncertain items
    const uncertain = plan.metadata?.uncertainItems || [];
    const badge = val.valid
      ? `<span class="badge ok">✓ 校验通过 Valid</span>`
      : `<span class="badge err">${val.errorCount} Errors</span>`;
    const issuesHtml = [
      ...val.issues.map((i) => `<div class="issue ${i.severity}"><b>${i.code}</b>: ${escapeHtml(i.message)}<small>${escapeHtml(i.suggestion || '')}</small></div>`),
      ...uncertain.map((u) => `<div class="issue"><b>待确认 Uncertain</b>: ${escapeHtml(u.message)}</div>`),
    ].join('') || `<div class="issue">无几何或结构错误 · No issues detected.</div>`;

    validationEl.innerHTML = `<h3>校验与待确认 Validation ${badge}</h3><div class="issue-list">${issuesHtml}</div>`;

    // Selection Inspector (Lightweight Correction)
    const sel = controller.findSelectedObject();
    if (!sel) {
      inspectorEl.innerHTML = `
        <h3>轻量校正 Correction</h3>
        <div style="color:var(--muted);font-size:12.5px">点击模型中的房间或家具即可编辑名称、位置、尺寸、旋转或删除；拖动已选中的家具可在地面平移。</div>
        <div class="field">
          <label>全屋地板</label>
          <select class="ctrl" id="allFloorMat">
            ${Object.values(FLOOR_MATERIALS).map((m) => `<option value="${m.id}">${m.zh} (${m.name})</option>`).join('')}
          </select>
        </div>
        <div class="row">
          <button class="btn primary" id="applyAllFloorBtn">应用到所有房间</button>
        </div>
        <div class="field">
          <label>比例校准</label>
          <input class="ctrl" id="scaleFactorInput" type="number" step="0.01" value="1.00" min="0.2" max="5">
        </div>
        <div class="row">
          <button class="btn" id="applyScaleBtn">按倍率校准比例</button>
        </div>
      `;
      inspectorEl.querySelector('#applyAllFloorBtn').onclick = () => {
        const mat = inspectorEl.querySelector('#allFloorMat').value;
        controller.setAllFloorMaterial(mat);
      };
      inspectorEl.querySelector('#applyScaleBtn').onclick = () => {
        const factor = parseFloat(inspectorEl.querySelector('#scaleFactorInput').value);
        if (Number.isFinite(factor) && factor > 0 && factor !== 1) controller.calibrateScale({ factor });
      };
    } else if (sel.kind === 'room') {
      const r = sel.object;
      inspectorEl.innerHTML = `
        <h3>房间 Room · ${escapeHtml(r.id)}</h3>
        <div class="field"><label>名称 Name</label><input class="ctrl" id="roomNameIn" value="${escapeHtml(r.name)}"></div>
        <div class="field"><label>地板材质</label>
          <select class="ctrl" id="roomMatIn">
            ${Object.values(FLOOR_MATERIALS).map((m) => `<option value="${m.id}" ${m.id === r.floorMaterial ? 'selected' : ''}>${m.zh} (${m.name})</option>`).join('')}
          </select>
        </div>
        <div class="row">
          <button class="btn primary" id="saveRoomBtn">保存修改</button>
          <button class="btn danger" id="delObjBtn">删除房间</button>
        </div>
      `;
      inspectorEl.querySelector('#saveRoomBtn').onclick = () => {
        const name = inspectorEl.querySelector('#roomNameIn').value.trim();
        const mat = inspectorEl.querySelector('#roomMatIn').value;
        controller.dispatch([
          { op: 'update_room', roomId: r.id, name: name || r.name, floorMaterial: mat },
        ]);
      };
      inspectorEl.querySelector('#delObjBtn').onclick = () => controller.deleteSelected();
    } else if (sel.kind === 'furniture') {
      const f = sel.object;
      const dims = f.dimensions || { width: 1, depth: 1, height: 0.8 };
      inspectorEl.innerHTML = `
        <h3>家具 Furniture · ${escapeHtml(f.id)}</h3>
        <div class="grid-2">
          <label style="font-size:11.5px;color:var(--muted)">X (m)<input class="ctrl" id="fx" type="number" step="0.05" value="${f.position[0]}"></label>
          <label style="font-size:11.5px;color:var(--muted)">Z (m)<input class="ctrl" id="fz" type="number" step="0.05" value="${f.position[1]}"></label>
        </div>
        <div class="grid-3">
          <label style="font-size:11.5px;color:var(--muted)">宽 W<input class="ctrl" id="fw" type="number" step="0.05" value="${dims.width}"></label>
          <label style="font-size:11.5px;color:var(--muted)">深 D<input class="ctrl" id="fd" type="number" step="0.05" value="${dims.depth}"></label>
          <label style="font-size:11.5px;color:var(--muted)">高 H<input class="ctrl" id="fh" type="number" step="0.05" value="${dims.height}"></label>
        </div>
        <div class="field"><label>旋转 Rotation</label><input class="ctrl" id="frot" type="number" step="15" value="${f.rotation ?? 0}"></div>
        <div class="row">
          <button class="btn" id="rotMinus">-90°</button>
          <button class="btn" id="rotPlus">+90°</button>
          <button class="btn primary" id="applyFurnBtn">应用</button>
          <button class="btn danger" id="delObjBtn">删除</button>
        </div>
      `;
      inspectorEl.querySelector('#rotMinus').onclick = () => controller.rotateFurniture(f.id, { delta: -90 });
      inspectorEl.querySelector('#rotPlus').onclick = () => controller.rotateFurniture(f.id, { delta: 90 });
      inspectorEl.querySelector('#applyFurnBtn').onclick = () => {
        const x = parseFloat(inspectorEl.querySelector('#fx').value);
        const z = parseFloat(inspectorEl.querySelector('#fz').value);
        const width = parseFloat(inspectorEl.querySelector('#fw').value);
        const depth = parseFloat(inspectorEl.querySelector('#fd').value);
        const height = parseFloat(inspectorEl.querySelector('#fh').value);
        const rotation = parseFloat(inspectorEl.querySelector('#frot').value);
        controller.dispatch([
          { op: 'move_furniture', furnitureId: f.id, position: [x, z] },
          { op: 'resize_furniture', furnitureId: f.id, dimensions: { width, depth, height } },
          { op: 'rotate_furniture', furnitureId: f.id, rotation },
        ]);
      };
      inspectorEl.querySelector('#delObjBtn').onclick = () => controller.deleteSelected();
    }
  }

  // Event bindings
  sampleSel.onchange = async () => {
    const loaded = await fetchSample(sampleSel.value);
    controller.setPlan(loaded);
  };
  floorSel.onchange = () => scene?.setFloor(floorSel.value);
  undoBtn.onclick = () => controller.undo();
  redoBtn.onclick = () => controller.redo();
  repairBtn.onclick = () => controller.repair();
  viewIsoBtn.onclick = () => applyView('isometric');
  viewTopBtn.onclick = () => applyView('top');
  lowQBtn.onclick = () => {
    lowQuality = !lowQuality;
    scene?.setLowQuality(lowQuality);
    renderUI();
  };
  document.getElementById('resetCamBtn').onclick = () => scene?.resetView();

  document.querySelectorAll('[data-theme-btn]').forEach((btn) => {
    btn.onclick = () => applyTheme(btn.dataset.themeBtn);
  });

  document.getElementById('exportJsonBtn').onclick = () => downloadText(`${controller.plan.id}.json`, exportPlanJSON(controller.plan));
  document.getElementById('exportYamlBtn').onclick = () => downloadText(`${controller.plan.id}.yaml`, exportPlanYAML(controller.plan));
  document.getElementById('importBtn').onclick = () => fileInput.click();
  fileInput.onchange = async () => {
    const file = fileInput.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const { plan } = parsePlanAuto(text);
      controller.setPlan(plan);
    } catch (err) {
      alert(`导入失败 Import failed: ${err.message}`);
    }
    fileInput.value = '';
  };

  applyTheme(currentTheme);
  applyView(currentView, true);
  renderUI();

  // Automation / screenshot hook
  window.__HOUSE_STUDIO__ = {
    loadPlan(plan) {
      controller.setPlan(plan);
      scene?.setPlan(plan, { keepCamera: false });
      renderUI();
    },
    async loadSample(id) {
      sampleSel.value = id;
      const p = await fetchSample(id);
      controller.setPlan(p);
      scene?.setPlan(p, { keepCamera: false });
      renderUI();
    },
    setTheme(t) { applyTheme(t); },
    setView(v) { applyView(v, true); },
    setCamera(opts) { scene?.setCamera(opts, true); },
    snapshot() { return scene?.renderSnapshot('image/png') || null; },
    getValidation() { return controller.validation; },
  };
}

function escapeHtml(s) {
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

if (typeof document !== 'undefined') {
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bootStudio);
  else bootStudio();
}
