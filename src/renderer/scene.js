/**
 * Modular Three.js 3D Floor Plan Stage (`createFloorPlanScene`).
 *
 * Performance & Mobile Requirements (Section 14):
 *  - Client-side Three.js WebGL2 rendering with graceful failure handling.
 *  - On-demand rendering (draws only when camera, walls, lights, or selection change).
 *  - Automatically pauses when hidden (`document.visibilitychange` + `IntersectionObserver`).
 *  - Supports `lowQuality` mode (no MSAA, 1024px shadow maps, DPR <= 1).
 *  - Full GPU resource disposal (`dispose()`) to prevent memory leaks across reloads.
 *
 * Interactive Capabilities (Sections 10 & 12):
 *  - Three visual themes (`natural`, `architectural`, `night`).
 *  - Seamless switching between Isometric 3D and Orthographic-like Top View.
 *  - Single-room camera focus & multi-floor switching.
 *  - Picking & visual selection ring for rooms, furniture, and interactive lights.
 *  - Optional pointer dragging of selected furniture on the floor plane (lightweight correction).
 */

import * as THREE from 'three';
import { normalizeFloorPlan } from '../model/normalization.js';
import { MaterialLibrary, THEME_PRESETS } from './materials.js';
import { buildFloorArchitecture } from './architecture.js';
import { buildFloorFurniture } from './furniture.js';
import { AnchorLightFixture, createThemeLighting } from './lighting.js';

const rad = THREE.MathUtils.degToRad;
const clamp = THREE.MathUtils.clamp;

function disposeObjectTree(root) {
  const geometries = new Set();
  const materials = new Set();
  root.traverse((obj) => {
    if (obj.geometry) geometries.add(obj.geometry);
    if (obj.material) {
      const list = Array.isArray(obj.material) ? obj.material : [obj.material];
      for (const m of list) materials.add(m);
    }
  });
  for (const g of geometries) g.dispose?.();
  for (const m of materials) m.dispose?.();
}

export function createFloorPlanScene(canvas, rawPlan, options = {}) {
  const {
    theme: initialTheme,
    lowQuality: initialLowQuality = false,
    viewMode: initialViewMode = 'isometric',
    preserveDrawingBuffer = false,
    editable: initialEditable = false,
    onPick = () => {},
    onMoveFurniture = () => {},
    onLightToggle = () => {},
    onFloorChange = () => {},
  } = options;

  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: !initialLowQuality,
    alpha: false,
    powerPreference: initialLowQuality ? 'low-power' : 'high-performance',
    preserveDrawingBuffer,
  });
  let lowQuality = initialLowQuality;
  let editable = Boolean(initialEditable);
  renderer.setPixelRatio(lowQuality ? 1 : Math.min(window.devicePixelRatio || 1, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.shadowMap.autoUpdate = false;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(26, 1, 0.2, 200);

  let plan = normalizeFloorPlan(rawPlan);
  let themeName = initialTheme || plan.theme || 'natural';
  let viewMode = initialViewMode || plan.camera?.mode || 'isometric';
  let activeFloorId = plan.floors[0]?.id;
  let focusedRoomId = null;
  let selected = null; // { kind: 'room'|'furniture', id }

  let matLib = null;
  let lightRig = null;
  const contentRoot = new THREE.Group();
  scene.add(contentRoot);

  let floorEntries = new Map();
  let lightFixtures = new Map();
  let lightStates = new Map();
  let selectionHelper = null;

  // Camera rig state
  const rig = {
    az: plan.camera?.azimuth ?? 32,
    el: viewMode === 'top' ? 88.5 : (plan.camera?.elevation ?? 48),
    dist: 24,
    zoom: plan.camera?.zoom ?? 1,
    target: new THREE.Vector3(),
    pan: new THREE.Vector3(),
    goal: { az: 32, el: 48, dist: 24, target: new THREE.Vector3() },
  };

  let width = Math.max(1, canvas.clientWidth || 800);
  let height = Math.max(1, canvas.clientHeight || 500);
  let running = true;
  let raf = 0;
  let lastTime = 0;
  let dirtyFrames = 3;
  let needShadowUpdate = true;
  let disposed = false;

  function activeFloor() {
    return plan.floors.find((f) => f.id === activeFloorId) || plan.floors[0];
  }

  function rebuildContent({ keepCamera = false } = {}) {
    // Clean previous meshes and materials
    disposeObjectTree(contentRoot);
    contentRoot.clear();
    matLib?.dispose();
    if (lightRig) {
      lightRig.key.shadow.dispose();
      scene.remove(lightRig.sky, lightRig.key, lightRig.key.target, lightRig.fill);
      lightRig = null;
    }

    const theme = THEME_PRESETS[themeName] || THEME_PRESETS.natural;
    scene.background = new THREE.Color(theme.background);
    renderer.toneMappingExposure = theme.exposure;

    matLib = new MaterialLibrary(themeName, plan.materials, lowQuality);
    lightRig = createThemeLighting(scene, theme, plan.bounds, { lowQuality });

    floorEntries = new Map();
    lightFixtures = new Map();

    for (let i = 0; i < plan.floors.length; i++) {
      const f = plan.floors[i];
      const fGroup = new THREE.Group();
      fGroup.position.y = f.elevation;
      const arch = buildFloorArchitecture(f, matLib, {
        isGroundFloor: i === 0,
        interiorCutHeight: f.interiorWallHeight ?? null,
      });
      const furn = buildFloorFurniture(f.furniture, matLib);
      fGroup.add(arch.group, furn.group);

      const floorLights = [];
      for (const anchor of f.deviceAnchors || []) {
        if (anchor.kind !== 'light') continue;
        const unit = new AnchorLightFixture(anchor, f.height, f.rooms.find(room => room.id === anchor.roomId));
        const st = lightStates.get(anchor.id);
        if (st) unit.applyState(st);
        fGroup.add(unit.group);
        lightFixtures.set(anchor.id, unit);
        floorLights.push(unit);
      }

      contentRoot.add(fGroup);
      floorEntries.set(f.id, { floor: f, group: fGroup, arch, furn, floorLights });
    }

    if (!floorEntries.has(activeFloorId)) {
      activeFloorId = plan.floors[0]?.id;
    }

    // Selection indicator ring
    selectionHelper = new THREE.Group();
    selectionHelper.visible = false;
    contentRoot.add(selectionHelper);
    updateSelectionVisual();

    applyFloorVisibility();
    if (!keepCamera) {
      rig.az = plan.camera?.azimuth ?? 32;
      rig.el = viewMode === 'top' ? 88.5 : (plan.camera?.elevation ?? 48);
      rig.zoom = plan.camera?.zoom ?? 1;
      rig.pan.set(0, 0, 0);
      rig.goal.az = rig.az;
      rig.goal.el = rig.el;
    }
    computeCameraGoal();
    updateRig(1, true);
    needShadowUpdate = true;
    wake(3);
  }

  function applyFloorVisibility() {
    const cur = activeFloor();
    if (!cur) return;
    for (const [id, entry] of floorEntries) {
      entry.group.visible = entry.floor.elevation <= cur.elevation + 0.001;
      for (const l of entry.floorLights) l.group.visible = id === cur.id;
      entry.arch.setCutawayEnabled(viewMode !== 'top');
    }
    needShadowUpdate = true;
  }

  function updateSelectionVisual() {
    if (!selectionHelper) return;
    disposeObjectTree(selectionHelper);
    selectionHelper.clear();
    selectionHelper.visible = false;
    if (!selected) return;

    const entry = floorEntries.get(activeFloorId);
    if (!entry) return;
    const theme = THEME_PRESETS[themeName] || THEME_PRESETS.natural;
    const lineMat = new THREE.LineBasicMaterial({ color: theme.selectionColor });

    if (selected.kind === 'furniture') {
      const node = entry.furn.byId.get(selected.id);
      if (!node) return;
      const dims = node.userData.dimensions || { width: 0.8, depth: 0.8, height: 0.7 };
      const pad = 0.08;
      const geo = new THREE.EdgesGeometry(new THREE.BoxGeometry(dims.width + pad, 0.04, dims.depth + pad));
      const boxLines = new THREE.LineSegments(geo, lineMat);
      boxLines.position.set(node.position.x, entry.floor.elevation + 0.03, node.position.z);
      boxLines.rotation.y = node.rotation.y;
      selectionHelper.add(boxLines);
      selectionHelper.visible = true;
    } else if (selected.kind === 'room') {
      const room = entry.floor.rooms.find((r) => r.id === selected.id);
      if (!room || room.polygon.length < 3) return;
      const pts = room.polygon.map(([x, z]) => new THREE.Vector3(x, entry.floor.elevation + 0.03, z));
      pts.push(pts[0].clone());
      const geo = new THREE.BufferGeometry().setFromPoints(pts);
      selectionHelper.add(new THREE.Line(geo, lineMat));
      selectionHelper.visible = true;
    }
  }

  const fwd = new THREE.Vector3();
  const right = new THREE.Vector3();
  const up = new THREE.Vector3();
  const tmpV = new THREE.Vector3();

  function computeBasis(azDeg, elDeg) {
    const a = rad(azDeg);
    const e = rad(elDeg);
    fwd.set(-Math.sin(a) * Math.cos(e), -Math.sin(e), -Math.cos(a) * Math.cos(e));
    right.set(Math.cos(a), 0, -Math.sin(a));
    up.crossVectors(right, fwd);
  }

  function computeCameraGoal() {
    const cur = activeFloor();
    if (!cur) return;
    const y = cur.elevation;
    const H = cur.height;
    let b = cur.bounds;
    let fill = 0.76;

    if (focusedRoomId) {
      const room = cur.rooms.find((r) => r.id === focusedRoomId);
      if (room) {
        b = room.bounds;
        fill = 0.78;
      }
    }

    const box3 = new THREE.Box3(
      new THREE.Vector3(b.minX - 0.35, y - 0.15, b.minZ - 0.35),
      new THREE.Vector3(b.maxX + 0.35, y + H * 0.9, b.maxZ + 0.35)
    );
    const c = box3.getCenter(new THREE.Vector3());
    computeBasis(rig.goal.az, rig.goal.el);
    const tanV = Math.tan(rad(camera.fov / 2)) * fill;
    const tanH = tanV * camera.aspect;
    let dist = 2;
    for (let i = 0; i < 8; i++) {
      tmpV.set(i & 1 ? box3.max.x : box3.min.x, i & 2 ? box3.max.y : box3.min.y, i & 4 ? box3.max.z : box3.min.z).sub(c);
      const depth = tmpV.dot(fwd);
      dist = Math.max(dist, Math.abs(tmpV.dot(right)) / tanH - depth, Math.abs(tmpV.dot(up)) / tanV - depth);
    }
    rig.goal.dist = dist * rig.zoom;
    rig.goal.target.copy(c).add(rig.pan);
  }

  function updateRig(dt, instant = false) {
    const k = instant ? 1 : 1 - Math.exp(-dt * 8);
    const g = rig.goal;
    const delta =
      Math.abs(g.az - rig.az) +
      Math.abs(g.el - rig.el) +
      Math.abs(g.dist - rig.dist) * 2 +
      rig.target.distanceTo(g.target) * 4;
    rig.az += (g.az - rig.az) * k;
    rig.el += (g.el - rig.el) * k;
    rig.dist += (g.dist - rig.dist) * k;
    rig.target.lerp(g.target, k);

    computeBasis(rig.az, rig.el);
    camera.position.copy(rig.target).addScaledVector(fwd, -rig.dist);
    camera.up.set(0, 1, 0);
    camera.lookAt(rig.target);

    const a = rad(rig.az);
    if (viewMode !== 'top') {
      for (const { arch } of floorEntries.values()) {
        arch.setViewDirection(Math.sin(a), Math.cos(a), instant, editable ? 90 : rig.el);
      }
    }
    const cur = activeFloor();
    lightRig?.followAzimuth(a, cur?.elevation || 0);
    return delta > 0.002;
  }

  function wake(frames = 2) {
    if (disposed) return;
    dirtyFrames = Math.max(dirtyFrames, frames);
    if (running && !raf) {
      lastTime = performance.now();
      raf = requestAnimationFrame(loop);
    }
  }

  function renderNow() {
    if (disposed) return;
    if (needShadowUpdate) {
      renderer.shadowMap.needsUpdate = true;
      needShadowUpdate = false;
    }
    renderer.render(scene, camera);
  }

  function loop(now) {
    raf = 0;
    if (disposed || !running) return;
    const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
    lastTime = now;

    let active = updateRig(dt, false);
    for (const { arch } of floorEntries.values()) {
      const state = arch.update(dt);
      if (state) active = true;
      if (state === 'stopped') needShadowUpdate = true;
    }

    if (active || dirtyFrames > 0 || needShadowUpdate) {
      renderNow();
      dirtyFrames = Math.max(0, dirtyFrames - 1);
    }
    if (running && (active || dirtyFrames > 0)) {
      raf = requestAnimationFrame(loop);
    }
  }

  function resize() {
    if (disposed) return;
    const rect = canvas.getBoundingClientRect();
    // A hidden web view can briefly have zero CSS size during a fold.
    // Its drawing buffer is in device pixels and must never be used as CSS input.
    const w = Math.round(rect.width);
    const h = Math.round(rect.height);
    if (!w || !h || w !== width || h !== height) cancelGesture();
    if (!w || !h) return;
    needShadowUpdate = true;
    width = w;
    height = h;
    renderer.setPixelRatio(lowQuality ? 1 : Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    computeCameraGoal();
    updateRig(1, true);
    renderNow();
  }

  // Pointer interaction: orbit, pan, zoom, pick, and optional furniture drag
  const raycaster = new THREE.Raycaster();
  const ndc = new THREE.Vector2();
  const floorPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
  const hitPt = new THREE.Vector3();

  let drag = null;
  let draggingFurniture = null;
  const pointers = new Map();
  let pinchStart = null;

  function cancelGesture() {
    pointers.clear();
    pinchStart = drag = null;
    if (draggingFurniture) {
      draggingFurniture.node.position.copy(draggingFurniture.original);
      draggingFurniture = null;
      needShadowUpdate = true;
      wake(2);
    }
    canvas.style.cursor = 'grab';
  }

  function setRay(ev) {
    const r = canvas.getBoundingClientRect();
    ndc.set(((ev.clientX - r.left) / r.width) * 2 - 1, -((ev.clientY - r.top) / r.height) * 2 + 1);
    raycaster.setFromCamera(ndc, camera);
  }

  function pickAt(ev) {
    setRay(ev);
    const entry = floorEntries.get(activeFloorId);
    if (!entry) return null;
    const targets = [
      ...entry.floorLights.map((u) => u.hit),
      ...entry.furn.group.children,
      ...entry.arch.roomMeshes,
    ];
    const hits = raycaster.intersectObjects(targets, true);
    for (const h of hits) {
      if (h.object.userData?.isContactShadow) continue;
      if (h.object.userData?.kind) return h.object.userData;
    }
    return null;
  }

  const onPointerDown = (ev) => {
    canvas.setPointerCapture?.(ev.pointerId);
    pointers.set(ev.pointerId, { x: ev.clientX, y: ev.clientY });

    if (pointers.size === 2) {
      const [a, b] = [...pointers.values()];
      pinchStart = { dist: Math.hypot(b.x - a.x, b.y - a.y) || 1, zoom: rig.zoom };
      drag = null;
      draggingFurniture = null;
      return;
    }

    // If editable mode and clicking an already-selected furniture item with Shift/primary drag
    if (editable && selected?.kind === 'furniture' && ev.button === 0 && !ev.shiftKey) {
      const hit = pickAt(ev);
      if (hit?.kind === 'furniture' && hit.id === selected.id) {
        const cur = activeFloor();
        floorPlane.constant = -(cur?.elevation || 0);
        setRay(ev);
        if (raycaster.ray.intersectPlane(floorPlane, hitPt)) {
          const entry = floorEntries.get(activeFloorId);
          const node = entry?.furn.byId.get(selected.id);
          if (node) {
            draggingFurniture = {
              id: selected.id,
              node,
              original: node.position.clone(),
              offsetX: node.position.x - hitPt.x,
              offsetZ: node.position.z - hitPt.z,
              moved: false,
            };
            canvas.style.cursor = 'move';
            return;
          }
        }
      }
    }

    const isPan = ev.button === 1 || ev.button === 2 || ev.shiftKey;
    drag = {
      x: ev.clientX,
      y: ev.clientY,
      az: rig.goal.az,
      el: rig.goal.el,
      panX: rig.pan.x,
      panZ: rig.pan.z,
      isPan,
      moved: false,
    };
  };

  const onPointerMove = (ev) => {
    if (pointers.has(ev.pointerId)) pointers.set(ev.pointerId, { x: ev.clientX, y: ev.clientY });

    if (pinchStart && pointers.size >= 2) {
      const [a, b] = [...pointers.values()];
      const d = Math.hypot(b.x - a.x, b.y - a.y) || 1;
      rig.zoom = clamp(pinchStart.zoom * (pinchStart.dist / d), 0.35, 2.2);
      computeCameraGoal();
      wake();
      return;
    }

    if (draggingFurniture) {
      setRay(ev);
      if (raycaster.ray.intersectPlane(floorPlane, hitPt)) {
        const nx = Math.round((hitPt.x + draggingFurniture.offsetX) * 20) / 20; // 5cm snap
        const nz = Math.round((hitPt.z + draggingFurniture.offsetZ) * 20) / 20;
        draggingFurniture.node.position.x = nx;
        draggingFurniture.node.position.z = nz;
        draggingFurniture.moved = true;
        updateSelectionVisual();
        needShadowUpdate = true;
        wake();
      }
      return;
    }

    if (!drag) return;
    const dx = ev.clientX - drag.x;
    const dy = ev.clientY - drag.y;
    if (!drag.moved && Math.hypot(dx, dy) > 4) {
      drag.moved = true;
      canvas.style.cursor = 'grabbing';
    }
    if (!drag.moved) return;

    if (drag.isPan || viewMode === 'top') {
      const scale = (rig.dist * Math.tan(rad(camera.fov / 2)) * 2) / Math.max(1, height);
      const a = rad(rig.az);
      rig.pan.x = drag.panX - (Math.cos(a) * dx + Math.sin(a) * dy) * scale;
      rig.pan.z = drag.panZ - (-Math.sin(a) * dx + Math.cos(a) * dy) * scale;
    } else {
      rig.goal.az = drag.az - dx * 0.38;
      rig.goal.el = clamp(drag.el + dy * 0.3, 10, 88.5);
    }
    computeCameraGoal();
    wake();
  };

  const onPointerUp = (ev) => {
    pointers.delete(ev.pointerId);
    if (pointers.size < 2) pinchStart = null;

    if (draggingFurniture) {
      const df = draggingFurniture;
      draggingFurniture = null;
      canvas.style.cursor = 'grab';
      if (df.moved) {
        onMoveFurniture({
          id: df.id,
          position: [Math.round(df.node.position.x * 100) / 100, Math.round(df.node.position.z * 100) / 100],
        });
      }
      return;
    }

    if (!drag) return;
    const wasMoved = drag.moved;
    drag = null;
    canvas.style.cursor = 'grab';
    if (wasMoved) return;

    const hit = pickAt(ev);
    if (hit?.kind === 'light') {
      onLightToggle(hit.id);
      return;
    }
    if (hit?.kind === 'furniture' || hit?.kind === 'room') {
      selected = { kind: hit.kind, id: hit.id };
    } else {
      selected = null;
    }
    updateSelectionVisual();
    onPick(hit);
    wake();
  };

  const onWheel = (ev) => {
    ev.preventDefault();
    rig.zoom = clamp(rig.zoom * Math.exp(ev.deltaY * 0.0012), 0.35, 2.2);
    computeCameraGoal();
    wake();
  };

  const onContextMenu = (ev) => ev.preventDefault();
  const onVisibilityChange = () => {
    running = !document.hidden;
    if (running) wake(2);
  };

  canvas.style.cursor = 'grab';
  canvas.addEventListener('pointerdown', onPointerDown);
  canvas.addEventListener('pointermove', onPointerMove);
  canvas.addEventListener('pointerup', onPointerUp);
  canvas.addEventListener('pointercancel', cancelGesture);
  canvas.addEventListener('wheel', onWheel, { passive: false });
  canvas.addEventListener('contextmenu', onContextMenu);
  if (typeof document !== 'undefined') {
    document.addEventListener('visibilitychange', onVisibilityChange);
  }

  let resizeObs = null;
  let interObs = null;
  if (typeof ResizeObserver !== 'undefined') {
    resizeObs = new ResizeObserver(() => resize());
    resizeObs.observe(canvas);
  }
  if (typeof IntersectionObserver !== 'undefined') {
    interObs = new IntersectionObserver(([e]) => {
      running = e.isIntersecting && !document.hidden;
      if (running) wake(2);
    });
    interObs.observe(canvas);
  }

  // Initial build
  rebuildContent({ keepCamera: false });
  resize();

  return {
    get plan() { return plan; },
    get theme() { return themeName; },
    get viewMode() { return viewMode; },
    get floorId() { return activeFloorId; },
    get selected() { return selected; },

    setPlan(nextRawPlan, { keepCamera = true } = {}) {
      plan = normalizeFloorPlan(nextRawPlan);
      rebuildContent({ keepCamera });
      resize();
    },

    setTheme(nextTheme) {
      if (!THEME_PRESETS[nextTheme] || nextTheme === themeName) return;
      themeName = nextTheme;
      rebuildContent({ keepCamera: true });
    },

    setLowQuality(flag) {
      lowQuality = Boolean(flag);
      renderer.setPixelRatio(lowQuality ? 1 : Math.min(window.devicePixelRatio || 1, 2));
      rebuildContent({ keepCamera: true });
    },

    setViewMode(mode, { instant = false } = {}) {
      viewMode = mode === 'top' ? 'top' : 'isometric';
      rig.pan.set(0, 0, 0);
      if (viewMode === 'top') {
        rig.goal.az = 0;
        rig.goal.el = 89;
        rig.zoom = 1.08;
      } else {
        rig.goal.az = plan.camera?.azimuth ?? 32;
        rig.goal.el = plan.camera?.elevation ?? 48;
        rig.zoom = plan.camera?.zoom ?? 1;
      }
      applyFloorVisibility();
      resize();
      if (instant) {
        updateRig(1, true);
        renderNow();
      } else {
        wake(4);
      }
    },

    setFloor(floorId) {
      if (!floorEntries.has(floorId) || floorId === activeFloorId) return;
      activeFloorId = floorId;
      focusedRoomId = null;
      selected = null;
      applyFloorVisibility();
      updateSelectionVisual();
      computeCameraGoal();
      onFloorChange(floorId);
      wake(4);
    },

    focusRoom(roomId) {
      focusedRoomId = roomId || null;
      rig.pan.set(0, 0, 0);
      computeCameraGoal();
      wake(4);
    },

    setSelected(sel) {
      selected = sel;
      updateSelectionVisual();
      wake(2);
    },

    setEditable(flag) {
      editable = Boolean(flag);
      wake(2);
      if (!editable && selected?.kind === 'furniture') {
        selected = null;
        updateSelectionVisual();
        wake(2);
      }
    },

    setLightState(anchorId, state) {
      lightStates.set(anchorId, state);
      const unit = lightFixtures.get(anchorId);
      if (unit) {
        unit.applyState(state);
        wake(2);
      }
    },

    resetView() {
      focusedRoomId = null;
      rig.pan.set(0, 0, 0);
      rig.zoom = plan.camera?.zoom ?? 1;
      rig.goal.az = viewMode === 'top' ? 0 : (plan.camera?.azimuth ?? 32);
      rig.goal.el = viewMode === 'top' ? 89 : (plan.camera?.elevation ?? 48);
      computeCameraGoal();
      wake(4);
    },

    setCamera({ azimuth, elevation, zoom } = {}, instant = true) {
      if (Number.isFinite(azimuth)) rig.goal.az = azimuth;
      if (Number.isFinite(elevation)) rig.goal.el = clamp(elevation, 8, 89.2);
      if (Number.isFinite(zoom)) rig.zoom = clamp(zoom, 0.35, 2.2);
      computeCameraGoal();
      if (instant) {
        updateRig(1, true);
        renderNow();
      } else {
        wake(4);
      }
    },

    renderSnapshot(mime = 'image/png') {
      updateRig(1, true);
      needShadowUpdate = true;
      renderNow();
      return canvas.toDataURL(mime);
    },

    resize,

    dispose() {
      if (disposed) return;
      disposed = true;
      running = false;
      if (raf) cancelAnimationFrame(raf);
      resizeObs?.disconnect();
      interObs?.disconnect();
      canvas.removeEventListener('pointerdown', onPointerDown);
      canvas.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('pointerup', onPointerUp);
      canvas.removeEventListener('pointercancel', cancelGesture);
      canvas.removeEventListener('wheel', onWheel);
      canvas.removeEventListener('contextmenu', onContextMenu);
      if (typeof document !== 'undefined') {
        document.removeEventListener('visibilitychange', onVisibilityChange);
      }
      disposeObjectTree(contentRoot);
      matLib?.dispose();
      lightRig?.key.shadow.dispose();
      renderer.dispose();
    },
  };
}
