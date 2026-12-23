"""Zero-dependency pure-Python SVG architectural Top View & Isometric preview renderer for HA LLM/MCP tools."""

from __future__ import annotations

import html
import math
from typing import Any

from .validation import FURNITURE_CATALOG_SUMMARY, polygon_area, polygon_bounds, polygon_centroid

THEMES = {
    "natural": {
        "bg": "#f5f1ea", "grid": "#e7e0d4", "wall": "#49423a",
        "window": "#86b5bc", "door": "#b8895a", "furn": "#dfd5c5",
        "furn_stroke": "#8d7d6a", "text": "#2e2923", "muted": "#7a7166", "room": "#efe5d6",
    },
    "architectural": {
        "bg": "#f5f5f3", "grid": "#e6e6e3", "wall": "#2e2e2c",
        "window": "#a5b5bc", "door": "#777772", "furn": "#ecebe7",
        "furn_stroke": "#8f8e88", "text": "#222220", "muted": "#73736e", "room": "#f2f1ed",
    },
    "night": {
        "bg": "#181a1f", "grid": "#262930", "wall": "#dad4ca",
        "window": "#7ca8bd", "door": "#d4a36a", "furn": "#34363d",
        "furn_stroke": "#7f7b74", "text": "#f2efe9", "muted": "#9e9b94", "room": "#25272d",
    },
}


def _floor_by_id(plan: dict[str, Any], floor_id: str | None) -> dict[str, Any]:
    floors = plan.get("floors") or []
    if not floors:
        return {"id": "floor_1", "name": "Floor 1", "height": 2.8, "rooms": [], "walls": [], "openings": [], "furniture": []}
    if floor_id:
        for fl in floors:
            if fl.get("id") == floor_id:
                return fl
    return floors[0]


def _furn_corners(item: dict[str, Any]) -> list[tuple[float, float]]:
    spec = FURNITURE_CATALOG_SUMMARY.get(item.get("type", ""), {})
    default_size = spec.get("size", [0.8, 0.6, 0.75])
    dims = item.get("dimensions") or {}
    w = float(dims.get("width", default_size[0]))
    d = float(dims.get("depth", default_size[1]))
    px, pz = item.get("position", [0.0, 0.0])
    rad = math.radians(float(item.get("rotation", 0.0)))
    c, s = math.cos(rad), math.sin(rad)
    hw, hd = w / 2.0, d / 2.0
    return [
        (px + lx * c + lz * s, pz - lx * s + lz * c)
        for lx, lz in ((-hw, -hd), (hw, -hd), (hw, hd), (-hw, hd))
    ]


def render_top_view_svg(plan: dict[str, Any], floor_id: str | None = None, theme: str | None = None) -> str:
    """Render a scale-accurate 2D architectural Top View SVG with room labels, areas, walls, openings, and furniture."""
    fl = _floor_by_id(plan, floor_id)
    theme_name = theme or plan.get("theme") or "natural"
    p = THEMES.get(theme_name, THEMES["natural"])
    width, height = 900, 660

    all_pts = [pt for r in (fl.get("rooms") or []) for pt in (r.get("polygon") or [])]
    if not all_pts:
        all_pts = [[0.0, 0.0], [6.0, 4.0]]
    min_x, min_z, max_x, max_z = polygon_bounds(all_pts)
    span_x = max(1.0, max_x - min_x)
    span_z = max(1.0, max_z - min_z)
    pad = 72
    scale = min((width - pad * 2) / span_x, (height - pad * 2 - 24) / span_z)
    ox = (width - span_x * scale) / 2.0 - min_x * scale
    oz = (height - span_z * scale) / 2.0 + 12.0 - min_z * scale

    sx = lambda x: round(ox + x * scale, 1)
    sz = lambda z: round(oz + z * scale, 1)

    out = [
        f'<svg xmlns="http://www.w3.org/2000/svg" width="{width}" height="{height}" viewBox="0 0 {width} {height}">',
        f'<rect width="{width}" height="{height}" fill="{p["bg"]}"/>',
        f'<text x="24" y="28" fill="{p["text"]}" font-family="system-ui,sans-serif" font-size="15" font-weight="600">{html.escape(str(plan.get("name") or plan.get("id") or "Home"))} · {html.escape(str(fl.get("name") or fl.get("id")))}</text>',
        f'<text x="24" y="46" fill="{p["muted"]}" font-family="system-ui,sans-serif" font-size="11">{round(span_x, 2)}m × {round(span_z, 2)}m · Top View ({theme_name})</text>',
    ]

    for r in fl.get("rooms") or []:
        poly = r.get("polygon") or []
        if len(poly) < 3:
            continue
        pts = " ".join(f"{sx(x)},{sz(z)}" for x, z in poly)
        out.append(f'<polygon points="{pts}" fill="{p["room"]}" stroke="{p["wall"]}" stroke-width="4.5" stroke-linejoin="round"/>')

    for w in fl.get("walls") or []:
        if w.get("kind") == "open":
            continue
        st, en = w.get("start"), w.get("end")
        if st and en:
            out.append(f'<line x1="{sx(st[0])}" y1="{sz(st[1])}" x2="{sx(en[0])}" y2="{sz(en[1])}" stroke="{p["wall"]}" stroke-width="4"/>')

    for item in fl.get("furniture") or []:
        corners = _furn_corners(item)
        pts = " ".join(f"{sx(x)},{sz(z)}" for x, z in corners)
        out.append(f'<polygon points="{pts}" fill="{p["furn"]}" stroke="{p["furn_stroke"]}" stroke-width="1.2"/>')

    for o in fl.get("openings") or []:
        fr, to = o.get("from"), o.get("to")
        if not (isinstance(fr, list) and isinstance(to, list)):
            continue
        color = p["window"] if o.get("kind") == "window" else p["door"]
        out.append(f'<line x1="{sx(fr[0])}" y1="{sz(fr[1])}" x2="{sx(to[0])}" y2="{sz(to[1])}" stroke="{p["bg"]}" stroke-width="6"/>')
        out.append(f'<line x1="{sx(fr[0])}" y1="{sz(fr[1])}" x2="{sx(to[0])}" y2="{sz(to[1])}" stroke="{color}" stroke-width="2.8"/>')

    for r in fl.get("rooms") or []:
        poly = r.get("polygon") or []
        if len(poly) < 3:
            continue
        cx, cz = polygon_centroid(poly)
        area = round(polygon_area(poly), 1)
        out.append(f'<text x="{sx(cx)}" y="{sz(cz)}" text-anchor="middle" fill="{p["text"]}" font-family="system-ui,sans-serif" font-size="11.5" font-weight="600">{html.escape(str(r.get("name") or r.get("id")))}</text>')
        out.append(f'<text x="{sx(cx)}" y="{sz(cz) + 13}" text-anchor="middle" fill="{p["muted"]}" font-family="system-ui,sans-serif" font-size="9.5">{area} m²</text>')

    out.append("</svg>")
    return "\n".join(out)


def render_isometric_view_svg(plan: dict[str, Any], floor_id: str | None = None, theme: str | None = None) -> str:
    """Render an oblique 3D Isometric architectural preview SVG."""
    fl = _floor_by_id(plan, floor_id)
    theme_name = theme or plan.get("theme") or "natural"
    p = THEMES.get(theme_name, THEMES["natural"])
    width, height = 900, 640
    wall_h = float(fl.get("height", 2.8))

    az, el = math.radians(35.0), math.radians(35.0)
    ca, sa, ce, se = math.cos(az), math.sin(az), math.cos(el), math.sin(el)

    def proj_raw(x: float, y: float, z: float) -> tuple[float, float, float]:
        rx = x * ca - z * sa
        rz = x * sa + z * ca
        return rx, -y * ce + rz * se, rz

    samples = [
        (pt[0], y, pt[1])
        for r in (fl.get("rooms") or [])
        for pt in (r.get("polygon") or [])
        for y in (0.0, wall_h)
    ] or [(0.0, 0.0, 0.0), (6.0, wall_h, 4.0)]
    uvs = [proj_raw(*s) for s in samples]
    min_u, max_u = min(q[0] for q in uvs), max(q[0] for q in uvs)
    min_v, max_v = min(q[1] for q in uvs), max(q[1] for q in uvs)
    pad = 64
    scale = min((width - pad * 2) / max(1.0, max_u - min_u), (height - pad * 2 - 20) / max(1.0, max_v - min_v))
    off_u = (width - (max_u - min_u) * scale) / 2.0 - min_u * scale
    off_v = (height - (max_v - min_v) * scale) / 2.0 + 12.0 - min_v * scale

    def proj(x: float, y: float, z: float) -> tuple[float, float, float]:
        u, v, depth = proj_raw(x, y, z)
        return round(off_u + u * scale, 1), round(off_v + v * scale, 1), depth

    out = [
        f'<svg xmlns="http://www.w3.org/2000/svg" width="{width}" height="{height}" viewBox="0 0 {width} {height}">',
        f'<rect width="{width}" height="{height}" fill="{p["bg"]}"/>',
        f'<text x="24" y="28" fill="{p["text"]}" font-family="system-ui,sans-serif" font-size="15" font-weight="600">{html.escape(str(plan.get("name") or plan.get("id") or "Home"))} · {html.escape(str(fl.get("name") or fl.get("id")))}</text>',
        f'<text x="24" y="46" fill="{p["muted"]}" font-family="system-ui,sans-serif" font-size="11">Isometric 3D Preview ({theme_name})</text>',
    ]

    drawables: list[tuple[float, str]] = []
    for r in fl.get("rooms") or []:
        poly = r.get("polygon") or []
        if len(poly) < 3:
            continue
        pts = " ".join(f"{proj(x, 0.0, z)[0]},{proj(x, 0.0, z)[1]}" for x, z in poly)
        out.append(f'<polygon points="{pts}" fill="{p["room"]}" stroke="{p["grid"]}" stroke-width="1"/>')
        n = len(poly)
        for i in range(n):
            a, b = poly[i], poly[(i + 1) % n]
            p1, p2 = proj(a[0], 0.0, a[1]), proj(b[0], 0.0, b[1])
            p3, p4 = proj(b[0], wall_h * 0.72, b[1]), proj(a[0], wall_h * 0.72, a[1])
            depth = (p1[2] + p2[2]) / 2.0
            drawables.append((depth, f'<polygon points="{p1[0]},{p1[1]} {p2[0]},{p2[1]} {p3[0]},{p3[1]} {p4[0]},{p4[1]}" fill="{p["bg"]}" fill-opacity="0.72" stroke="{p["wall"]}" stroke-width="1"/>'))

    for item in fl.get("furniture") or []:
        corners = _furn_corners(item)
        spec = FURNITURE_CATALOG_SUMMARY.get(item.get("type", ""), {})
        fh = float((item.get("dimensions") or {}).get("height", spec.get("size", [0.8, 0.6, 0.75])[2]))
        top = [proj(x, fh, z) for x, z in corners]
        depth = sum(q[2] for q in top) / 4.0
        pts = " ".join(f"{q[0]},{q[1]}" for q in top)
        drawables.append((depth + 0.05, f'<polygon points="{pts}" fill="{p["furn"]}" stroke="{p["furn_stroke"]}" stroke-width="1"/>'))

    drawables.sort(key=lambda pair: pair[0])
    out.extend(svg for _, svg in drawables)
    out.append("</svg>")
    return "\n".join(out)
