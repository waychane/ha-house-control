/**
 * Pure 2D/3D architectural computational geometry for floor plan validation,
 * shared wall derivation (orthogonal & non-orthogonal), opening placement,
 * room containment, and scale calibration.
 *
 * Coordinate convention:
 *   X = East (+right), Z = South (+down in 2D top-down view), Y = Up.
 *   2D points are [x, z] in meters.
 */

export const EPS = 1e-4;

export function roundM(value, decimals = 4) {
  const f = 10 ** decimals;
  return Math.round(value * f) / f;
}

export function dist2D(a, b) {
  return Math.hypot(b[0] - a[0], b[1] - a[1]);
}

export function pointsEqual(a, b, tol = EPS) {
  return Math.abs(a[0] - b[0]) <= tol && Math.abs(a[1] - b[1]) <= tol;
}

/**
 * Signed area of a 2D polygon in XZ plane using the shoelace formula.
 * Positive = clockwise in screen (X right, Z down), i.e., counter-clockwise in standard math (X right, Z up).
 */
export function signedPolygonArea(polygon) {
  if (!Array.isArray(polygon) || polygon.length < 3) return 0;
  let sum = 0;
  for (let i = 0; i < polygon.length; i++) {
    const [x1, z1] = polygon[i];
    const [x2, z2] = polygon[(i + 1) % polygon.length];
    sum += x1 * z2 - x2 * z1;
  }
  return sum / 2;
}

export function polygonArea(polygon) {
  return Math.abs(signedPolygonArea(polygon));
}

/**
 * Ensure consistent positive signed area winding in XZ plane.
 * With positive signed area (x1*z2 - x2*z1 > 0), walking i -> i+1 has the interior on the RIGHT
 * in standard math (LEFT in screen coordinates with +Z down):
 * Specifically, for edge vector (dx, dz), inward normal = (-dz/L, dx/L) and outward normal = (dz/L, -dx/L).
 */
export function normalizePolygonWinding(polygon) {
  const cleaned = removeDuplicatePolygonPoints(polygon);
  if (cleaned.length < 3) return cleaned;
  return signedPolygonArea(cleaned) < 0 ? [...cleaned].reverse() : cleaned;
}

export function removeDuplicatePolygonPoints(polygon, tol = EPS) {
  if (!Array.isArray(polygon)) return [];
  const out = [];
  for (const pt of polygon) {
    if (!Array.isArray(pt) || pt.length !== 2 || !Number.isFinite(pt[0]) || !Number.isFinite(pt[1])) continue;
    const prev = out[out.length - 1];
    if (!prev || !pointsEqual(prev, pt, tol)) out.push([roundM(pt[0]), roundM(pt[1])]);
  }
  while (out.length > 1 && pointsEqual(out[0], out[out.length - 1], tol)) {
    out.pop();
  }
  return out;
}

export function polygonBounds(polygon) {
  let minX = Infinity, minZ = Infinity, maxX = -Infinity, maxZ = -Infinity;
  for (const [x, z] of polygon) {
    if (x < minX) minX = x;
    if (z < minZ) minZ = z;
    if (x > maxX) maxX = x;
    if (z > maxZ) maxZ = z;
  }
  return { minX, minZ, maxX, maxZ, width: maxX - minX, depth: maxZ - minZ };
}

export function polygonCentroid(polygon) {
  const area2 = signedPolygonArea(polygon) * 2;
  if (Math.abs(area2) < 1e-8) {
    const b = polygonBounds(polygon);
    return [(b.minX + b.maxX) / 2, (b.minZ + b.maxZ) / 2];
  }
  let cx = 0, cz = 0;
  for (let i = 0; i < polygon.length; i++) {
    const [x1, z1] = polygon[i];
    const [x2, z2] = polygon[(i + 1) % polygon.length];
    const f = x1 * z2 - x2 * z1;
    cx += (x1 + x2) * f;
    cz += (z1 + z2) * f;
  }
  return [roundM(cx / (3 * area2)), roundM(cz / (3 * area2))];
}

/**
 * Check if two closed segments [p1, p2] and [p3, p4] properly intersect (excluding shared endpoints).
 */
export function segmentsIntersect(p1, p2, p3, p4, eps = 1e-6) {
  const cross = (a, b, c) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);
  const onSeg = (a, b, p) =>
    p[0] >= Math.min(a[0], b[0]) - eps && p[0] <= Math.max(a[0], b[0]) + eps &&
    p[1] >= Math.min(a[1], b[1]) - eps && p[1] <= Math.max(a[1], b[1]) + eps;

  const d1 = cross(p3, p4, p1);
  const d2 = cross(p3, p4, p2);
  const d3 = cross(p1, p2, p3);
  const d4 = cross(p1, p2, p4);

  if (((d1 > eps && d2 < -eps) || (d1 < -eps && d2 > eps)) &&
      ((d3 > eps && d4 < -eps) || (d3 < -eps && d4 > eps))) {
    return true;
  }
  // Collinear overlap (excluding touching at endpoints only)
  if (Math.abs(d1) <= eps && Math.abs(d2) <= eps && Math.abs(d3) <= eps && Math.abs(d4) <= eps) {
    const vx = p2[0] - p1[0], vz = p2[1] - p1[1];
    const len2 = vx * vx + vz * vz;
    if (len2 < eps * eps) return false;
    const t3 = ((p3[0] - p1[0]) * vx + (p3[1] - p1[1]) * vz) / len2;
    const t4 = ((p4[0] - p1[0]) * vx + (p4[1] - p1[1]) * vz) / len2;
    const lo = Math.max(0, Math.min(t3, t4));
    const hi = Math.min(1, Math.max(t3, t4));
    return hi - lo > eps;
  }
  if (Math.abs(d1) <= eps && onSeg(p3, p4, p1)) return !pointsEqual(p1, p3, eps) && !pointsEqual(p1, p4, eps);
  if (Math.abs(d2) <= eps && onSeg(p3, p4, p2)) return !pointsEqual(p2, p3, eps) && !pointsEqual(p2, p4, eps);
  if (Math.abs(d3) <= eps && onSeg(p1, p2, p3)) return !pointsEqual(p3, p1, eps) && !pointsEqual(p3, p2, eps);
  if (Math.abs(d4) <= eps && onSeg(p1, p2, p4)) return !pointsEqual(p4, p1, eps) && !pointsEqual(p4, p2, eps);
  return false;
}

export function polygonSelfIntersects(polygon) {
  const n = polygon.length;
  if (n < 4) return false;
  for (let i = 0; i < n; i++) {
    const a1 = polygon[i];
    const a2 = polygon[(i + 1) % n];
    for (let j = i + 2; j < n; j++) {
      if (i === 0 && j === n - 1) continue; // adjacent wrap-around
      const b1 = polygon[j];
      const b2 = polygon[(j + 1) % n];
      if (segmentsIntersect(a1, a2, b1, b2)) return true;
    }
  }
  return false;
}

/**
 * Point-in-polygon (ray casting + boundary tolerance).
 */
export function pointOnSegment(pt, a, b, tol = 1e-3) {
  const proj = projectPointToSegment(pt, a, b);
  return proj.distance <= tol && proj.t >= -1e-4 && proj.t <= 1 + 1e-4;
}

export function pointInPolygon(pt, polygon, includeBoundary = true, boundaryTol = 1e-3) {
  if (!Array.isArray(polygon) || polygon.length < 3) return false;
  const [px, pz] = pt;
  if (includeBoundary) {
    for (let i = 0; i < polygon.length; i++) {
      if (pointOnSegment(pt, polygon[i], polygon[(i + 1) % polygon.length], boundaryTol)) return true;
    }
  }
  let inside = false;
  for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i++) {
    const [xi, zi] = polygon[i];
    const [xj, zj] = polygon[j];
    const intersects = (zi > pz) !== (zj > pz) && px < ((xj - xi) * (pz - zi)) / (zj - zi + 1e-15) + xi;
    if (intersects) inside = !inside;
  }
  return inside;
}

/**
 * Compute whether two simple polygons have overlapping interior area (touching edges is allowed).
 */
export function polygonsOverlap(polyA, polyB, eps = 0.01) {
  const bA = polygonBounds(polyA);
  const bB = polygonBounds(polyB);
  if (bA.maxX <= bB.minX + eps || bB.maxX <= bA.minX + eps ||
      bA.maxZ <= bB.minZ + eps || bB.maxZ <= bA.minZ + eps) {
    return false;
  }
  // Check strict interior vertices
  for (const pt of polyA) {
    if (pointInPolygon(pt, polyB, false) && !isOnPolygonBoundary(pt, polyB, eps)) return true;
  }
  for (const pt of polyB) {
    if (pointInPolygon(pt, polyA, false) && !isOnPolygonBoundary(pt, polyA, eps)) return true;
  }
  // Check edge crossings (strict crossing)
  for (let i = 0; i < polyA.length; i++) {
    const a1 = polyA[i], a2 = polyA[(i + 1) % polyA.length];
    const midA = [(a1[0] + a2[0]) / 2, (a1[1] + a2[1]) / 2];
    if (pointInPolygon(midA, polyB, false) && !isOnPolygonBoundary(midA, polyB, eps)) return true;
    for (let j = 0; j < polyB.length; j++) {
      const b1 = polyB[j], b2 = polyB[(j + 1) % polyB.length];
      if (strictEdgeCrossing(a1, a2, b1, b2, eps)) return true;
    }
  }
  for (let j = 0; j < polyB.length; j++) {
    const b1 = polyB[j], b2 = polyB[(j + 1) % polyB.length];
    const midB = [(b1[0] + b2[0]) / 2, (b1[1] + b2[1]) / 2];
    if (pointInPolygon(midB, polyA, false) && !isOnPolygonBoundary(midB, polyA, eps)) return true;
  }
  // Check centroids (handles identical or strictly concentric polygons)
  const cA = polygonCentroid(polyA);
  if (pointInPolygon(cA, polyB, false) && !isOnPolygonBoundary(cA, polyB, eps)) return true;
  const cB = polygonCentroid(polyB);
  if (pointInPolygon(cB, polyA, false) && !isOnPolygonBoundary(cB, polyA, eps)) return true;
  return false;
}

function isOnPolygonBoundary(pt, poly, tol = 0.01) {
  for (let i = 0; i < poly.length; i++) {
    if (pointOnSegment(pt, poly[i], poly[(i + 1) % poly.length], tol)) return true;
  }
  return false;
}

function strictEdgeCrossing(p1, p2, p3, p4, eps = 1e-4) {
  const cross = (a, b, c) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);
  const d1 = cross(p3, p4, p1);
  const d2 = cross(p3, p4, p2);
  const d3 = cross(p1, p2, p3);
  const d4 = cross(p1, p2, p4);
  return ((d1 > eps && d2 < -eps) || (d1 < -eps && d2 > eps)) &&
         ((d3 > eps && d4 < -eps) || (d3 < -eps && d4 > eps));
}

/**
 * Project point onto line segment [a, b].
 * Returns { point, t (clamped 0..1), rawT, distance, along (meters from a) }.
 */
export function projectPointToSegment(pt, a, b) {
  const dx = b[0] - a[0];
  const dz = b[1] - a[1];
  const len2 = dx * dx + dz * dz;
  if (len2 < 1e-12) {
    return { point: [a[0], a[1]], t: 0, rawT: 0, distance: dist2D(pt, a), along: 0, length: 0 };
  }
  const length = Math.sqrt(len2);
  const rawT = ((pt[0] - a[0]) * dx + (pt[1] - a[1]) * dz) / len2;
  const t = Math.max(0, Math.min(1, rawT));
  const proj = [a[0] + dx * t, a[1] + dz * t];
  return {
    point: proj,
    t,
    rawT,
    distance: dist2D(pt, proj),
    along: t * length,
    length,
  };
}

/**
 * Canonical line representation for arbitrary-angle collinearity grouping:
 *   nx * x + nz * z = d, with angle in [0, PI).
 * Direction vector u = (-nz, nx) runs along the line.
 */
export function canonicalLine(a, b) {
  const dx = b[0] - a[0];
  const dz = b[1] - a[1];
  const len = Math.hypot(dx, dz);
  if (len < 1e-9) return null;
  let ux = dx / len;
  let uz = dz / len;
  // Normalize direction so ux > 0, or (ux == 0 and uz > 0)
  if (ux < -1e-7 || (Math.abs(ux) <= 1e-7 && uz < 0)) {
    ux = -ux;
    uz = -uz;
  }
  // Normal perpendicular to u
  const nx = -uz;
  const nz = ux;
  const d = nx * a[0] + nz * a[1];
  const ta = ux * a[0] + uz * a[1];
  const tb = ux * b[0] + uz * b[1];
  return {
    ux, uz, nx, nz, d,
    tMin: Math.min(ta, tb),
    tMax: Math.max(ta, tb),
    angleDeg: Math.round((Math.atan2(uz, ux) * 180 / Math.PI) * 10) / 10,
  };
}

export function pointOnCanonicalLine(line, t) {
  return [
    roundM(line.nx * line.d + line.ux * t),
    roundM(line.nz * line.d + line.uz * t),
  ];
}

/**
 * Compute the 4 corners of an oriented bounding box (furniture footprint) in XZ.
 * rotation (degrees): 0 means +Z is front, +X is right (matches Three.js rotation.y).
 */
export function furnitureCorners(position, width, depth, rotationDeg = 0) {
  const rad = (rotationDeg * Math.PI) / 180;
  const c = Math.cos(rad);
  const s = Math.sin(rad);
  const hw = width / 2;
  const hd = depth / 2;
  const local = [
    [-hw, -hd],
    [hw, -hd],
    [hw, hd],
    [-hw, hd],
  ];
  // Three.js Y-rotation: x' = x*cos + z*sin, z' = -x*sin + z*cos
  return local.map(([lx, lz]) => [
    roundM(position[0] + lx * c + lz * s),
    roundM(position[1] - lx * s + lz * c),
  ]);
}

/**
 * Find the closest point inside (or on) a polygon to `pt`, nudged inward by `margin`.
 */
export function nudgePointInsidePolygon(pt, polygon, margin = 0.08) {
  if (pointInPolygon(pt, polygon, false)) return pt;
  let best = polygonCentroid(polygon);
  let bestDist = dist2D(pt, best);
  for (let i = 0; i < polygon.length; i++) {
    const a = polygon[i];
    const b = polygon[(i + 1) % polygon.length];
    const proj = projectPointToSegment(pt, a, b);
    if (proj.distance < bestDist) {
      bestDist = proj.distance;
      best = proj.point;
    }
  }
  const c = polygonCentroid(polygon);
  const dx = c[0] - best[0];
  const dz = c[1] - best[1];
  const len = Math.hypot(dx, dz) || 1;
  const nudged = [roundM(best[0] + (dx / len) * margin), roundM(best[1] + (dz / len) * margin)];
  return pointInPolygon(nudged, polygon, true) ? nudged : c;
}

/**
 * Scale an entire floor plan uniformly around the origin (or floor min corner) by `factor`.
 */
export function scalePoint(pt, factor, origin = [0, 0]) {
  return [
    roundM(origin[0] + (pt[0] - origin[0]) * factor),
    roundM(origin[1] + (pt[1] - origin[1]) * factor),
  ];
}

/**
 * Convert legacy rect [x, z, w, d] into CCW-normalized 4-point polygon.
 */
export function rectToPolygon([x, z, w, d]) {
  return [
    [roundM(x), roundM(z)],
    [roundM(x + w), roundM(z)],
    [roundM(x + w), roundM(z + d)],
    [roundM(x), roundM(z + d)],
  ];
}
