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
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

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
  geo.rotateX(Math.PI / 2);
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
 * Build one complete 3D floor (plinth/slabs, room polygons, deduplicated walls with openings, cutaway groups).
 */
export function buildFloorArchitecture(floor, mats, { isGroundFloor = true, interiorCutHeight = null } = {}) {
  const group = new THREE.Group();
  const roomMeshes = [];
  const wallGroups = []; // Exterior walls with outward normals for dynamic cutaway

  const { minX, minZ, maxX, maxZ } = floor.bounds;

  // 1. Plinth (ground floor) or room-shaped floor slabs (upper floors)
  if (isGroundFloor) {
    const pw = Math.max(1, maxX - minX) + 0.72;
    const pd = Math.max(1, maxZ - minZ) + 0.72;
    const plinthGeo = new RoundedBoxGeometry(pw, 0.28, pd, 2, 0.08);
    const plinth = new THREE.Mesh(plinthGeo, mats.standard(mats.theme.plinthColor, { roughness: 0.92 }));
    plinth.position.set((minX + maxX) / 2, -0.145, (minZ + maxZ) / 2);
    plinth.receiveShadow = true;
    group.add(plinth);
  } else {
    const slabMat = mats.standard(mats.theme.slabColor, { roughness: 0.92 });
    for (const room of floor.rooms) {
      const slab = buildPolygonSlab(room, floor.slabThickness || 0.28, slabMat);
      if (slab) group.add(slab);
    }
  }

  // 2. Room floor polygons
  for (const room of floor.rooms) {
    const mesh = buildPolygonFloor(room, mats.floor(room.floorMaterial));
    if (mesh) {
      roomMeshes.push(mesh);
      group.add(mesh);
    }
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

    // Balcony railing
    if (wall.kind === 'railing') {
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
          if (isExterior) {
            const c = wallBox(cursor, a, 0, CURB_HEIGHT, t, wallMats);
            if (c) curb.add(c);
          }
        }

        // Sill wall below opening (for windows)
        const sill = op.sillHeight ?? 0;
        const head = Math.min(H, sill + (op.height ?? 2.1));
        if (sill > 0.02) {
          const sillMesh = wallBox(a, b, 0, Math.min(sill, H), t, wallMats);
          if (sillMesh) tall.add(sillMesh);
          if (isExterior) {
            const c = wallBox(a, b, 0, Math.min(CURB_HEIGHT, sill), t, wallMats);
            if (c) curb.add(c);
          }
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
        if (isExterior) {
          const c = wallBox(cursor, extEnd, 0, CURB_HEIGHT, t, wallMats);
          if (c) curb.add(c);
        }
      }
    }

    curb.visible = false;
    if (isExterior && wall.outwardNormal) {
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
    const low = Math.min(1, CURB_HEIGHT / Math.max(0.2, wg.H));
    const smooth = wg.up * wg.up * (3 - 2 * wg.up);
    wg.tall.scale.y = low + (1 - low) * smooth;
  }

  return {
    group,
    roomMeshes,
    setViewDirection(dx, dz, instant = false) {
      for (const wg of wallGroups) {
        const dot = wg.nx * dx + wg.nz * dz;
        if (wg.near === null || instant) {
          wg.near = dot > NEAR_THRESHOLD;
          wg.up = wg.near ? 0 : 1;
          applyWallPose(wg);
        } else {
          wg.near = dot > NEAR_THRESHOLD + (wg.near ? -NEAR_HYSTERESIS : NEAR_HYSTERESIS);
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
