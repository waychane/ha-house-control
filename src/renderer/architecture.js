/**
 * True 3D architectural geometry builder for schemaVersion 1.0 floor plans.
 *
 * Capabilities (Section 8):
 *  - Arbitrary simple polygon rooms (rectangular, L-shaped, polygonal, angled walls) via THREE.ShapeGeometry
 *  - Deduplicated shared walls & freestanding partitions at ANY angle (zero Z-fighting)
 *  - True wall openings: single/double/sliding/balcony_sliding doors, standard/floor_to_ceiling/bay windows, archways
 *  - Balcony parapets & glass balustrades
 *  - Camera-aware cutaway exterior walls for any wall normal orientation
 *  - Multi-floor plinth and polygon-matched inter-floor slabs
 */

import * as THREE from 'three';


const CURB_HEIGHT = 0.14;
const UV_TILE_METERS = 2.4;
const NEAR_THRESHOLD = 0.18;
const NEAR_HYSTERESIS = 0.06;
const WALL_ANIM_SECONDS = 0.26;

/**
 * Create a triangulated horizontal floor mesh from an arbitrary 2D polygon [[x, z], ...].
 * Maps world-space meters directly onto UVs so adjacent rooms share seamless plank/tile alignment.
 */
function buildPolygonFloor(room, material) {
  const poly = room.polygon;
  if (!Array.isArray(poly) || poly.length < 3) return null;
  // Shape lives in XY; rotating by -PI/2 around X maps shape(x, y) -> world(x, 0, -y).
  // So set shape y = -z to land at exact world (x, 0, z).
  const shape = new THREE.Shape();
  shape.moveTo(poly[0][0], -poly[0][1]);
  for (let i = 1; i < poly.length; i++) {
    shape.lineTo(poly[i][0], -poly[i][1]);
  }
  shape.closePath();

  const geo = new THREE.ShapeGeometry(shape);
  geo.rotateX(-Math.PI / 2);

  const pos = geo.attributes.position;
  const uv = geo.attributes.uv;
  for (let i = 0; i < pos.count; i++) {
    uv.setXY(i, pos.getX(i) / UV_TILE_METERS, pos.getZ(i) / UV_TILE_METERS);
  }

  const mesh = new THREE.Mesh(geo, material);
  mesh.receiveShadow = true;
  mesh.userData = { kind: 'room', id: room.id, roomId: room.id, name: room.name };
  return mesh;
}

/**
 * Create an extruded slab underneath an upper floor room polygon.
 */
function buildPolygonSlab(room, slabThickness, material) {
  const poly = room.polygon;
  if (!Array.isArray(poly) || poly.length < 3) return null;
  const shape = new THREE.Shape();
  shape.moveTo(poly[0][0], -poly[0][1]);
  for (let i = 1; i < poly.length; i++) shape.lineTo(poly[i][0], -poly[i][1]);
  shape.closePath();
  const geo = new THREE.ExtrudeGeometry(shape, { depth: slabThickness - 0.008, bevelEnabled: false });
  geo.rotateX(-Math.PI / 2);
  geo.translate(0, -slabThickness + 0.008, 0);
  const mesh = new THREE.Mesh(geo, material);
  mesh.position.y = -0.004;
  mesh.receiveShadow = true;
  return mesh;
}

/**
 * Helper: place a box in wall-local coordinates:
 *   local X = distance along wall from start (0 .. wall.length)
 *   local Y = height above floor (0 .. wall.height)
 *   local Z = across thickness (-t/2 .. +t/2)
 */
function wallBox(a, b, y0, y1, thickness, material, zOffset = 0, castShadow = true) {
  const len = b - a;
  const h = y1 - y0;
  if (len <= 0.004 || h <= 0.004 || thickness <= 0.002) return null;
  const geo = new THREE.BoxGeometry(len, h, thickness);
  // Box faces ±X, +Y, -Y, ±Z. Only the top has a distinct cap.
  if (Array.isArray(material) && material.length === 6 && material.every((m, i) => i === 2 || m === material[0])) {
    geo.clearGroups();
    geo.addGroup(0, 12, 0);
    geo.addGroup(12, 6, 2);
    geo.addGroup(18, 18, 0);
  }
  const mesh = new THREE.Mesh(geo, material);
  mesh.position.set((a + b) / 2, (y0 + y1) / 2, zOffset);
  mesh.castShadow = castShadow;
  mesh.receiveShadow = true;
  return mesh;
}

/**
 * Build architectural detail inside a wall opening (door leaves, sliding glass, window mullions, bay window).
 */
function buildOpeningDetail(opening, a, b, wallHeight, wallThickness, mats, parent, outwardSign = 1) {
  const width = b - a;
  const y0 = opening.sillHeight ?? 0;
  const y1 = Math.min(wallHeight, y0 + (opening.height ?? 2.1));
  const frameMat = mats.frame();
  const glassMat = mats.glass();
  const doorMat = mats.doorLeaf();
  const fw = 0.045;
  const ft = Math.min(wallThickness + 0.02, 0.16);

  if (opening.kind === 'opening') {
    // Clean cased archway / open passage jambs
    const left = wallBox(a, a + 0.03, y0, y1, wallThickness + 0.01, frameMat, 0, true);
    const right = wallBox(b - 0.03, b, y0, y1, wallThickness + 0.01, frameMat, 0, true);
    if (left) parent.add(left);
    if (right) parent.add(right);
    return;
  }

  if (opening.kind === 'door') {
    // Frame jambs & head
    const left = wallBox(a, a + fw, y0, y1, ft, frameMat);
    const right = wallBox(b - fw, b, y0, y1, ft, frameMat);
    const head = wallBox(a, b, y1 - fw, y1, ft, frameMat);
    if (left) parent.add(left);
    if (right) parent.add(right);
    if (head) parent.add(head);

    const innerW = Math.max(0.2, width - fw * 2);
    const innerH = Math.max(0.5, y1 - y0 - fw);

    if (opening.subtype === 'balcony_sliding' || opening.subtype === 'sliding') {
      const panels = width >= 2.6 ? 3 : 2;
      const pw = innerW / panels;
      for (let i = 0; i < panels; i++) {
        const pa = a + fw + i * pw;
        const pb = pa + pw;
        const zOff = (i % 2 === 0 ? -0.022 : 0.022);
        const st = 0.036;
        // Slim sliding frame + glazing
        for (const bar of [
          wallBox(pa, pa + st, y0, y0 + innerH, 0.04, frameMat, zOff),
          wallBox(pb - st, pb, y0, y0 + innerH, 0.04, frameMat, zOff),
          wallBox(pa, pb, y0, y0 + st, 0.04, frameMat, zOff),
          wallBox(pa, pb, y0 + innerH - st, y0 + innerH, 0.04, frameMat, zOff),
        ]) {
          if (bar) parent.add(bar);
        }
        const pane = wallBox(pa + st, pb - st, y0 + st, y0 + innerH - st, 0.016, glassMat, zOff, false);
        if (pane) parent.add(pane);
      }
      return;
    }

    if (opening.subtype === 'double' || opening.subtype === 'french') {
      const leafW = innerW / 2 - 0.01;
      for (const side of [-1, 1]) {
        const pivot = new THREE.Group();
        pivot.position.set(side < 0 ? a + fw : b - fw, y0, 0);
        pivot.rotation.y = side < 0 ? -0.35 : 0.35;
        const leaf = new THREE.Mesh(new THREE.BoxGeometry(leafW, innerH - 0.01, 0.04), doorMat);
        leaf.position.set(side < 0 ? leafW / 2 : -leafW / 2, innerH / 2, 0);
        leaf.castShadow = leaf.receiveShadow = true;
        pivot.add(leaf);
        parent.add(pivot);
      }
      return;
    }

    // Standard single door leaf slightly ajar (22 deg) so circulation reads immediately in 3D & top view
    const swingLeft = opening.swing === 'inward_left' || opening.swing === 'outward_left';
    const swingOut = opening.swing === 'outward_left' || opening.swing === 'outward_right';
    const pivot = new THREE.Group();
    pivot.position.set(swingLeft ? a + fw : b - fw, y0, 0);
    const angle = (swingLeft ? -1 : 1) * (swingOut ? -0.38 : 0.38);
    pivot.rotation.y = angle;
    const leaf = new THREE.Mesh(new THREE.BoxGeometry(innerW - 0.01, innerH - 0.01, 0.042), doorMat);
    leaf.position.set(swingLeft ? innerW / 2 : -innerW / 2, innerH / 2, 0);
    leaf.castShadow = leaf.receiveShadow = true;
    pivot.add(leaf);
    parent.add(pivot);
    return;
  }

  if (opening.kind === 'window') {
    const isBay = opening.subtype === 'bay';
    if (isBay) {
      // Protruding 3D bay window box with seat bench + wrap-around glazing
      const bayDepth = opening.bayDepth ?? 0.55;
      const zDir = outwardSign;
      const zCenter = zDir * (wallThickness / 2 + bayDepth / 2);
      // Bay bench / sill seat
      const bench = wallBox(a - 0.02, b + 0.02, 0, Math.max(0.42, y0), bayDepth + wallThickness, mats.wall('warm_white'), zDir * (bayDepth / 2));
      if (bench) parent.add(bench);
      // Bay roof / lintel
      const cap = wallBox(a - 0.02, b + 0.02, y1, Math.min(wallHeight, y1 + 0.18), bayDepth + wallThickness, mats.wall('warm_white'), zDir * (bayDepth / 2));
      if (cap) parent.add(cap);
      // Front & side glass panels
      const frontGlass = wallBox(a + fw, b - fw, Math.max(0.42, y0), y1, 0.022, glassMat, zDir * (wallThickness / 2 + bayDepth - 0.03), false);
      if (frontGlass) parent.add(frontGlass);
      for (const sx of [a + 0.02, b - 0.02]) {
        const sideGlass = wallBox(sx - 0.012, sx + 0.012, Math.max(0.42, y0), y1, bayDepth - 0.04, glassMat, zCenter, false);
        if (sideGlass) parent.add(sideGlass);
      }
      // Corner mullions
      for (const mx of [a + 0.025, b - 0.025]) {
        const post = wallBox(mx - 0.025, mx + 0.025, Math.max(0.42, y0), y1, 0.05, frameMat, zDir * (wallThickness / 2 + bayDepth - 0.03));
        if (post) parent.add(post);
      }
      return;
    }

    // Standard / floor-to-ceiling / casement window
    const pane = wallBox(a + fw, b - fw, y0 + fw, y1 - fw, 0.022, glassMat, 0, false);
    if (pane) parent.add(pane);
    const bars = [
      [a, a + fw, y0, y1],
      [b - fw, b, y0, y1],
      [a, b, y0, y0 + fw],
      [a, b, y1 - fw, y1],
    ];
    if (width >= 1.2) {
      const divisions = width >= 2.5 ? 3 : 2;
      for (let i = 1; i < divisions; i++) {
        const mx = a + (width / divisions) * i;
        bars.push([mx - fw / 2, mx + fw / 2, y0, y1]);
      }
    }
    for (const [fa, fb, fy0, fy1] of bars) {
      const m = wallBox(fa, fb, fy0, fy1, 0.065, frameMat);
      if (m) parent.add(m);
    }
  }
}

/**
 * World-space wall contact mask, shared by all floor finishes on this level.
 */
function floorOcclusion(floor, mats) {
  if (mats.lowQuality || typeof document === 'undefined') return null;
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 512;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;
  const { minX, minZ, maxX, maxZ } = floor.bounds;
  ctx.fillStyle = '#fff';
  ctx.fillRect(0, 0, 512, 512);
  ctx.scale(512 / Math.max(.01, maxX - minX), 512 / Math.max(.01, maxZ - minZ));
  ctx.translate(-minX, -minZ);
  ctx.lineCap = 'round';
  // Bake diffuse falloff once per floor. Keep door thresholds clear.
  for (const wall of floor.walls) {
    if (wall.kind === 'open' || wall.kind === 'railing' || wall.length < .02) continue;
    ctx.save();
    ctx.translate(...wall.start);
    ctx.rotate(Math.atan2(wall.end[1] - wall.start[1], wall.end[0] - wall.start[0]));
    const doors = (floor.openings || []).filter(o => o.hostAttached && o.wallId === wall.id && o.kind === 'door')
      .sort((a, b) => a.offset - b.offset);
    ctx.beginPath();
    let from = 0;
    for (const door of doors) {
      const a = door.offset;
      if (a > from) { ctx.moveTo(from, 0); ctx.lineTo(a, 0); }
      from = Math.max(from, a + door.width);
    }
    if (from < wall.length) { ctx.moveTo(from, 0); ctx.lineTo(wall.length, 0); }
    for (const spread of [.04, .08, .14, .22, .34, .50]) {
      ctx.lineWidth = (wall.thickness || .12) + spread;
      ctx.strokeStyle = 'rgba(0,0,0,.09)';
      ctx.stroke();
    }
    ctx.restore();
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.flipY = false;
  texture.channel = 1;
  mats.textures.push(texture);
  return texture;
}

// One blurred silhouette avoids seams between neighbouring room shadows.
function groundingShadow(floor, mats, depth) {
  if (mats.lowQuality || typeof document === 'undefined') return null;
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 512;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;
  const { minX, minZ, maxX, maxZ } = floor.bounds;
  const span = Math.max(1, maxX - minX, maxZ - minZ) * 1.25;
  const cx = (minX + maxX) / 2, cz = (minZ + maxZ) / 2;
  ctx.translate(256, 256);
  ctx.scale(512 / span, 512 / span);
  ctx.translate(-cx, -cz);
  ctx.beginPath();
  for (const { polygon } of floor.rooms) {
    const points = THREE.ShapeUtils.isClockWise(polygon.map(([x, z]) => new THREE.Vector2(x, z)))
      ? polygon : [...polygon].reverse();
    points.forEach(([x, z], i) => i ? ctx.lineTo(x, z) : ctx.moveTo(x, z));
    ctx.closePath();
  }
  ctx.fillStyle = '#302a26';
  ctx.shadowColor = 'rgba(40,32,26,.7)';
  ctx.shadowBlur = 22;
  ctx.shadowOffsetY = 5;
  ctx.fill();
  ctx.shadowBlur = 7;
  ctx.shadowOffsetY = 1;
  ctx.fill();
  const map = new THREE.CanvasTexture(canvas);
  map.colorSpace = THREE.SRGBColorSpace;
  mats.textures.push(map);
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(span, span),
    new THREE.MeshBasicMaterial({ map, transparent: true, opacity: .36, depthWrite: false }));
  mesh.rotation.x = -Math.PI / 2;
  mesh.position.set(cx, -depth - .01, cz);
  mesh.userData.isContactShadow = true;
  return mesh;
}

export function buildFloorArchitecture(floor, mats, { isGroundFloor = true, interiorCutHeight = null } = {}) {
  const group = new THREE.Group();
  const roomMeshes = [];
  const wallGroups = []; // Exterior orientation and interior elevation cutaways

  const { minX, minZ, maxX, maxZ } = floor.bounds;

  // Follow the actual floor outline, including recesses and courtyards.
  const slabMat = mats.standard(isGroundFloor ? mats.theme.plinthColor : mats.theme.slabColor, { roughness: .92 });
  const slabDepth = isGroundFloor ? .22 : Math.max(.02, floor.slabThickness || .28);
  const shadow = isGroundFloor && groundingShadow(floor, mats, slabDepth);
  if (shadow) group.add(shadow);
  const ao = floorOcclusion(floor, mats);
  const surfaces = new Map();
  for (const room of floor.rooms) {
    const slab = buildPolygonSlab(room, slabDepth, slabMat);
    if (slab) group.add(slab);
    const base = mats.floor(room.floorMaterial);
    if (ao && !surfaces.has(base)) {
      const surface = base.clone();
      surface.aoMap = ao;
      surfaces.set(base, surface);
    }
    const mesh = buildPolygonFloor(room, surfaces.get(base) || base);
    if (!mesh) continue;
    if (ao) {
      const pos = mesh.geometry.attributes.position;
      const uv = new THREE.BufferAttribute(new Float32Array(pos.count * 2), 2);
      for (let i = 0; i < pos.count; i++) {
        uv.setXY(i, (pos.getX(i) - minX) / Math.max(.01, maxX - minX),
          (pos.getZ(i) - minZ) / Math.max(.01, maxZ - minZ));
      }
      mesh.geometry.setAttribute('uv1', uv);
    }
    roomMeshes.push(mesh);
    group.add(mesh);
  }

  // Group openings by host wall ID
  const openingsByWall = new Map();
  for (const o of floor.openings || []) {
    if (!o.wallId || !o.hostAttached) continue;
    if (!openingsByWall.has(o.wallId)) openingsByWall.set(o.wallId, []);
    openingsByWall.get(o.wallId).push(o);
  }
  for (const list of openingsByWall.values()) {
    list.sort((x, y) => (x.offset ?? 0) - (y.offset ?? 0));
  }

  // 3. Build every deduplicated wall segment at its true orientation (supports orthogonal & angled walls)
  for (const wall of floor.walls || []) {
    if (wall.kind === 'open' || wall.length < 0.02) continue;

    const dx = wall.end[0] - wall.start[0];
    const dz = wall.end[1] - wall.start[1];
    const len = wall.length;
    const angle = Math.atan2(-dz, dx); // Three.js rotation.y rotates local +X toward (cos a, 0, -sin a)
    const wallMats = mats.wall(wall.material);
    const t = wall.thickness || (wall.kind === 'exterior' ? 0.2 : 0.12);
    const isExterior = wall.kind === 'exterior' || wall.kind === 'railing';
    const H = wall.kind === 'railing'
      ? Math.min(wall.height ?? 1.05, 1.2)
      : (!isExterior && interiorCutHeight != null ? Math.min(wall.height ?? floor.height, interiorCutHeight) : (wall.height ?? floor.height));

    // Wall anchor sits at wall.start with local +X pointing to wall.end
    const anchor = new THREE.Group();
    anchor.position.set(wall.start[0], 0, wall.start[1]);
    anchor.rotation.y = angle;
    group.add(anchor);

    const tall = new THREE.Group();
    const curb = new THREE.Group();
    anchor.add(tall, curb);

    // Local +Z direction in world coordinates after rotation.y = angle is (sin(angle), cos(angle)) = (-dz/len, dx/len)
    // Outward normal check to orient bay windows outward
    let outwardSign = 1;
    if (wall.outwardNormal) {
      const localZx = -dz / len;
      const localZz = dx / len;
      const dot = localZx * wall.outwardNormal[0] + localZz * wall.outwardNormal[1];
      outwardSign = dot >= 0 ? 1 : -1;
    }

    // Keep real doorway gaps when the wall is lowered.
    const cutHeight = isExterior ? CURB_HEIGHT : Math.min(.48, H);
    function addCurb(start, end, height = cutHeight) {
      const mesh = wallBox(start, end, 0, Math.min(height, cutHeight), t, wallMats);
      if (mesh) curb.add(mesh);
    }

    // Frameless glazing with a slim perimeter, leaving door hosts on the normal path.
    if (wall.kind === 'partition' && (wall.material === 'glass' || mats.customMap.get(wall.material)?.category === 'glass')
        && !openingsByWall.has(wall.id) && len > .1 && H > .1) {
      const frame = mats.frame();
      const edge = .024;
      tall.add(wallBox(edge, len - edge, edge, H - edge, .012, mats.glass(), 0, false),
        wallBox(0, edge, 0, H, .035, frame), wallBox(len - edge, len, 0, H, .035, frame),
        wallBox(edge, len - edge, 0, edge, .035, frame), wallBox(edge, len - edge, H - edge, H, .035, frame));
    } else if (wall.kind === 'railing') {
      const base = wallBox(-t / 2, len + t / 2, 0, 0.16, t, wallMats);
      const glassPanel = wallBox(0, len, 0.16, H - 0.05, 0.02, mats.glass(), 0, false);
      const handrail = wallBox(-t / 2, len + t / 2, H - 0.05, H, 0.06, mats.standard(mats.theme.railingColor, { roughness: 0.55, metalness: 0.25 }));
      if (base) tall.add(base);
      if (glassPanel) tall.add(glassPanel);
      if (handrail) tall.add(handrail);
      const curbMesh = wallBox(-t / 2, len + t / 2, 0, CURB_HEIGHT, t, wallMats);
      if (curbMesh) curb.add(curbMesh);
    } else {
      const wallOpenings = openingsByWall.get(wall.id) || [];
      // Extend ends slightly by half wall thickness so corners miter cleanly without gaps
      const extStart = -t / 2;
      const extEnd = len + t / 2;

      let cursor = extStart;
      for (const op of wallOpenings) {
        const a = Math.max(cursor, Math.max(0, op.offset ?? 0));
        const b = Math.min(len, a + (op.width ?? 0.9));
        if (b <= a + 0.02) continue;

        // Solid wall section before opening
        if (a > cursor + 0.004) {
          const seg = wallBox(cursor, a, 0, H, t, wallMats);
          if (seg) tall.add(seg);
          addCurb(cursor, a);
        }

        // Sill wall below opening (for windows)
        const sill = op.sillHeight ?? 0;
        const head = Math.min(H, sill + (op.height ?? 2.1));
        if (sill > 0.02) {
          const sillMesh = wallBox(a, b, 0, Math.min(sill, H), t, wallMats);
          if (sillMesh) tall.add(sillMesh);
          addCurb(a, b, sill);
        }

        // Lintel wall above opening
        if (head < H - 0.02) {
          const lintel = wallBox(a, b, head, H, t, wallMats);
          if (lintel) tall.add(lintel);
        }

        // Opening frame / door / window / bay geometry
        buildOpeningDetail(op, a, b, H, t, mats, tall, outwardSign);
        cursor = b;
      }

      // Trailing solid wall section after last opening
      if (extEnd > cursor + 0.004) {
        const seg = wallBox(cursor, extEnd, 0, H, t, wallMats);
        if (seg) tall.add(seg);
        addCurb(cursor, extEnd);
      }
    }

    curb.visible = false;
    if (!isExterior && curb.children.length && H > cutHeight) {
      wallGroups.push({
        interior: true, H, tall, curb, near: null, up: 1,
        x: (wall.start[0] + wall.end[0] - minX - maxX) / 2,
        z: (wall.start[1] + wall.end[1] - minZ - maxZ) / 2,
      });
    } else if (isExterior && wall.outwardNormal) {
      wallGroups.push({
        nx: wall.outwardNormal[0],
        nz: wall.outwardNormal[1],
        H,
        tall,
        curb,
        near: null,
        up: 1,
      });
    }
  }

  function applyWallPose(wg) {
    const sunk = wg.up <= 0.001;
    wg.curb.visible = sunk;
    wg.tall.visible = !sunk;
    const low = Math.min(1, (wg.interior ? .48 : CURB_HEIGHT) / Math.max(0.2, wg.H));
    const smooth = wg.up * wg.up * (3 - 2 * wg.up);
    wg.tall.scale.y = low + (1 - low) * smooth;
  }

  return {
    group,
    roomMeshes,
    setViewDirection(dx, dz, instant = false, elevation = 90) {
      for (const wg of wallGroups) {
        // Preserve the far side of the room and avoid flicker near thresholds.
        const snap = wg.near === null || instant;
        const bias = snap ? 0 : wg.near ? -1 : 1;
        wg.near = wg.interior
          ? elevation < 33 - bias * 2 && wg.x * dx + wg.z * dz > -.5 + bias * .15
          : wg.nx * dx + wg.nz * dz > NEAR_THRESHOLD + bias * NEAR_HYSTERESIS;
        if (snap) {
          wg.up = wg.near ? 0 : 1;
          applyWallPose(wg);
        }
      }
    },
    setCutawayEnabled(enabled) {
      for (const wg of wallGroups) {
        if (!enabled) {
          wg.near = false;
          wg.up = 1;
          applyWallPose(wg);
        }
      }
    },
    update(dt) {
      let moving = false;
      let stopped = false;
      for (const wg of wallGroups) {
        const goal = wg.near ? 0 : 1;
        if (wg.up === goal) continue;
        const step = dt / WALL_ANIM_SECONDS;
        wg.up = goal > wg.up ? Math.min(goal, wg.up + step) : Math.max(goal, wg.up - step);
        applyWallPose(wg);
        if (wg.up === goal) stopped = true;
        else moving = true;
      }
      return moving ? 'moving' : stopped ? 'stopped' : null;
    },
  };
}
