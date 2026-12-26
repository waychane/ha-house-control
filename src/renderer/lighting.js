/**
 * Theme-aware architectural lighting rig and interactive DeviceAnchor light fixtures
 * for the v1.0 Three.js renderer.
 */

import * as THREE from 'three';

function kelvinToHex(kelvin = 3000) {
  const k = Math.max(2000, Math.min(6500, kelvin));
  if (k <= 2700) return '#ffc984';
  if (k <= 3500) return '#ffdfad';
  if (k <= 4500) return '#fff1d9';
  return '#e6f0ff';
}

/**
 * Create ambient + directional key/fill lighting tuned to the active visual theme.
 */
export function createThemeLighting(scene, theme, bounds, { lowQuality = false } = {}) {
  const cx = (bounds.minX + bounds.maxX) / 2;
  const cz = (bounds.minZ + bounds.maxZ) / 2;
  const span = Math.max(6, bounds.maxX - bounds.minX, bounds.maxZ - bounds.minZ);

  const sky = new THREE.HemisphereLight(theme.skyColor, theme.groundColor, theme.skyIntensity);
  scene.add(sky);

  const key = new THREE.DirectionalLight(theme.keyColor, theme.keyIntensity);
  key.position.set(cx + span * 0.65, span * 1.15, cz + span * 0.55);
  key.target.position.set(cx, 0, cz);
  key.castShadow = true;
  const mapSize = lowQuality ? 1024 : 2048;
  key.shadow.mapSize.set(mapSize, mapSize);
  key.shadow.camera.left = -span * 0.85;
  key.shadow.camera.right = span * 0.85;
  key.shadow.camera.top = span * 0.85;
  key.shadow.camera.bottom = -span * 0.85;
  key.shadow.camera.near = 0.5;
  key.shadow.camera.far = span * 4;
  key.shadow.bias = -0.0006;
  key.shadow.normalBias = 0.035;
  key.shadow.radius = lowQuality ? 2 : 4;
  scene.add(key, key.target);

  const fill = new THREE.DirectionalLight(theme.fillColor, theme.fillIntensity);
  fill.position.set(cx - span * 0.7, span * 0.75, cz - span * 0.5);
  scene.add(fill);

  return {
    sky,
    key,
    fill,
    applyTheme(nextTheme) {
      sky.color.set(nextTheme.skyColor);
      sky.groundColor.set(nextTheme.groundColor);
      sky.intensity = nextTheme.skyIntensity;
      key.color.set(nextTheme.keyColor);
      key.intensity = nextTheme.keyIntensity;
      fill.color.set(nextTheme.fillColor);
      fill.intensity = nextTheme.fillIntensity;
    },
    followAzimuth(azRad, elevationY = 0) {
      const r = span * 0.85;
      key.position.set(cx + Math.sin(azRad + 0.55) * r, elevationY + Math.max(9, span * 1.05), cz + Math.cos(azRad + 0.55) * r);
      key.target.position.set(cx, elevationY, cz);
      key.target.updateMatrixWorld();
    },
  };
}

// Bound an unspecified strip by the first wall in either direction, even in concave rooms.
function fittedStripLength(anchor, polygon) {
  const angle = THREE.MathUtils.degToRad(anchor.rotation || 0);
  const dx = Math.cos(angle), dz = -Math.sin(angle);
  let half = .6;
  for (let i = 0; i < (polygon?.length || 0); i++) {
    const [x, z] = polygon[i];
    const [endX, endZ] = polygon[(i + 1) % polygon.length];
    const ax = x - anchor.position[0], az = z - anchor.position[1];
    const ex = endX - x, ez = endZ - z;
    const cross = dx * ez - dz * ex;
    if (Math.abs(cross) < 1e-8) continue;
    const t = (ax * dz - az * dx) / cross;
    if (t >= 0 && t <= 1) half = Math.min(half, Math.abs((ax * ez - az * ex) / cross) - .1);
  }
  return Math.max(.1, half * 2);
}

/**
 * Interactive minimalist light fixture built from a DeviceAnchor (kind === 'light').
 */
export class AnchorLightFixture {
  constructor(anchor, floorHeight, room) {
    this.anchor = anchor;
    this.group = new THREE.Group();
    const y = anchor.elevation ?? Math.max(1.85, floorHeight - 0.12);
    this.group.position.set(anchor.position[0], y, anchor.position[1]);
    this.group.rotation.y = THREE.MathUtils.degToRad(anchor.rotation ?? 0);

    this.bulbMat = new THREE.MeshStandardMaterial({
      color: '#f5efe2',
      emissive: '#ffe0a6',
      emissiveIntensity: 0,
      roughness: 0.4,
    });

    const subtype = anchor.subtype || 'ceiling';
    if (subtype === 'pendant') {
      const cordH = Math.max(0.15, floorHeight - y);
      const cord = new THREE.Mesh(
        new THREE.CylinderGeometry(0.008, 0.008, cordH, 8),
        new THREE.MeshStandardMaterial({ color: '#6b655d', roughness: 0.7 })
      );
      cord.position.y = cordH / 2;
      const globe = new THREE.Mesh(new THREE.SphereGeometry(0.18, 20, 14), this.bulbMat);
      globe.scale.set(1.15, 0.78, 1.15);
      this.group.add(cord, globe);
    } else if (subtype === 'spots' || subtype === 'spot') {
      const bezel = new THREE.Mesh(new THREE.CylinderGeometry(.065, .065, .055, 16),
        new THREE.MeshStandardMaterial({ color: '#393838', roughness: .52 }));
      const lens = new THREE.Mesh(new THREE.CylinderGeometry(.046, .046, .058, 16), this.bulbMat);
      this.group.add(bezel, lens);
    } else if (subtype === 'strip') {
      const len = anchor.length ?? fittedStripLength(anchor, room?.polygon);
      const strip = new THREE.Mesh(new THREE.BoxGeometry(len, 0.025, 0.03), this.bulbMat);
      this.group.add(strip);
    } else {
      const disc = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.035, 24), this.bulbMat);
      this.group.add(disc);
    }

    // Invisible generous hit target for effortless tapping on mobile
    this.hit = new THREE.Mesh(
      new THREE.SphereGeometry(0.32, 10, 8),
      new THREE.MeshBasicMaterial({ visible: false })
    );
    this.hit.userData = { kind: 'light', id: anchor.id, roomId: anchor.roomId, name: anchor.name };
    this.group.add(this.hit);

    this.pointLight = new THREE.PointLight('#ffe2b0', 0, 5.5, 1.6);
    this.pointLight.position.y = -0.15;
    this.group.add(this.pointLight);
  }

  applyState(state = {}) {
    const on = Boolean(state.on);
    const brightness = Number.isFinite(state.brightness) ? state.brightness : 0.8;
    const hex = state.color || kelvinToHex(state.temp || 3000);
    this.bulbMat.color.set(on ? '#fff7ea' : '#aaa59d');
    this.bulbMat.emissive.set(hex);
    this.bulbMat.emissiveIntensity = on ? 0.55 + brightness * 1.15 : 0;
    this.pointLight.color.set(hex);
    this.pointLight.intensity = on ? (0.4 + brightness * 2.1) : 0;
  }
}
