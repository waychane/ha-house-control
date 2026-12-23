"""Pure-Python floor plan validator, auto-repair, summary, and transactional operations engine.

Provides full modeling parity inside Home Assistant without requiring Node.js on the HA host.
"""

from __future__ import annotations

from copy import deepcopy
from datetime import datetime, timezone
import math
import re
from typing import Any

from .const import (
    MAX_FLOORS,
    MAX_FURNITURE,
    MAX_OPENINGS,
    MAX_ROOMS,
    MAX_WALLS,
    SCHEMA_VERSION,
)

ID_RE = re.compile(r"^[a-zA-Z0-9][a-zA-Z0-9_.-]{0,63}$")
FORBIDDEN_KEYS = {"__proto__", "constructor", "prototype", "link", "tuya", "stream", "bindings"}
DECORATIVE_TYPES = {"plant", "vase", "decor", "book", "artwork"}

FURNITURE_CATALOG_SUMMARY: dict[str, dict[str, Any]] = {
    "sofa": {"cat": "living_room", "zh": "沙发", "size": [2.3, 0.95, 0.82]},
    "armchair": {"cat": "living_room", "zh": "单人沙发", "size": [0.92, 0.88, 0.80]},
    "coffee_table": {"cat": "living_room", "zh": "茶几", "size": [1.15, 0.65, 0.38]},
    "tv": {"cat": "living_room", "zh": "电视", "size": [1.45, 0.08, 0.84]},
    "tv_stand": {"cat": "living_room", "zh": "电视柜", "size": [2.0, 0.44, 0.48]},
    "sideboard": {"cat": "living_room", "zh": "边柜", "size": [1.5, 0.42, 0.78]},
    "rug": {"cat": "living_room", "zh": "地毯", "size": [2.4, 1.7, 0.018]},
    "floor_lamp": {"cat": "living_room", "zh": "落地灯", "size": [0.38, 0.38, 1.62]},
    "bookshelf": {"cat": "living_room", "zh": "书架", "size": [1.0, 0.34, 1.9]},
    "double_bed": {"cat": "bedroom", "zh": "双人床", "size": [1.8, 2.12, 1.02]},
    "single_bed": {"cat": "bedroom", "zh": "单人床", "size": [1.2, 2.05, 0.96]},
    "nightstand": {"cat": "bedroom", "zh": "床头柜", "size": [0.48, 0.42, 0.50]},
    "wardrobe": {"cat": "bedroom", "zh": "衣柜", "size": [1.8, 0.60, 2.25]},
    "desk": {"cat": "bedroom", "zh": "书桌", "size": [1.4, 0.68, 0.75]},
    "chair": {"cat": "bedroom", "zh": "椅子", "size": [0.50, 0.52, 0.84]},
    "dresser": {"cat": "bedroom", "zh": "斗柜", "size": [1.2, 0.46, 0.82]},
    "dining_table": {"cat": "dining_kitchen", "zh": "餐桌", "size": [1.6, 0.90, 0.75]},
    "dining_chair": {"cat": "dining_kitchen", "zh": "餐椅", "size": [0.46, 0.48, 0.82]},
    "dining_set": {"cat": "dining_kitchen", "zh": "餐桌椅组合", "size": [1.6, 1.7, 0.82]},
    "kitchen_cabinet": {"cat": "dining_kitchen", "zh": "橱柜", "size": [2.2, 0.62, 0.88]},
    "fridge": {"cat": "dining_kitchen", "zh": "冰箱", "size": [0.72, 0.70, 1.92]},
    "dishwasher": {"cat": "dining_kitchen", "zh": "洗碗机", "size": [0.60, 0.60, 0.85]},
    "stove": {"cat": "dining_kitchen", "zh": "灶台", "size": [0.75, 0.58, 0.88]},
    "sink": {"cat": "dining_kitchen", "zh": "水槽", "size": [0.80, 0.60, 0.88]},
    "toilet": {"cat": "bathroom", "zh": "马桶", "size": [0.40, 0.66, 0.78]},
    "vanity": {"cat": "bathroom", "zh": "洗手台", "size": [1.0, 0.50, 0.85]},
    "shower": {"cat": "bathroom", "zh": "淋浴房", "size": [0.95, 0.95, 2.05]},
    "bathtub": {"cat": "bathroom", "zh": "浴缸", "size": [1.68, 0.78, 0.58]},
    "washing_machine": {"cat": "other", "zh": "洗衣机", "size": [0.60, 0.60, 0.85]},
    "dryer": {"cat": "other", "zh": "烘干机", "size": [0.60, 0.60, 0.85]},
    "air_conditioner": {"cat": "other", "zh": "空调", "size": [0.92, 0.24, 0.30]},
    "robot_vacuum": {"cat": "other", "zh": "扫地机器人", "size": [0.40, 0.44, 0.46]},
    "curtain": {"cat": "other", "zh": "窗帘", "size": [2.0, 0.14, 2.45]},
    "storage_cabinet": {"cat": "other", "zh": "储物柜", "size": [1.0, 0.45, 2.1]},
    "stairs": {"cat": "other", "zh": "楼梯", "size": [1.0, 2.8, 2.8]},
}


def sanitize_plan(value: Any, depth: int = 0) -> Any:
    """Strip prototype-pollution keys and embedded live device links from untrusted input."""
    if depth > 24:
        raise ValueError("Input nesting depth exceeds maximum allowed limit (24).")
    if isinstance(value, list):
        return [sanitize_plan(v, depth + 1) for v in value]
    if isinstance(value, dict):
        return {
            k: sanitize_plan(v, depth + 1)
            for k, v in value.items()
            if isinstance(k, str) and k not in FORBIDDEN_KEYS
        }
    return value


def _round(v: float, ndigits: int = 4) -> float:
    return round(float(v), ndigits)


def _is_point2d(pt: Any) -> bool:
    return (
        isinstance(pt, list)
        and len(pt) == 2
        and all(isinstance(v, (int, float)) and math.isfinite(v) and abs(v) <= 500 for v in pt)
    )


def signed_polygon_area(poly: list[list[float]]) -> float:
    if len(poly) < 3:
        return 0.0
    total = 0.0
    n = len(poly)
    for i in range(n):
        x1, z1 = poly[i]
        x2, z2 = poly[(i + 1) % n]
        total += x1 * z2 - x2 * z1
    return total / 2.0


def polygon_area(poly: list[list[float]]) -> float:
    return abs(signed_polygon_area(poly))


def polygon_bounds(poly: list[list[float]]) -> tuple[float, float, float, float]:
    xs = [p[0] for p in poly]
    zs = [p[1] for p in poly]
    return min(xs), min(zs), max(xs), max(zs)


def polygon_centroid(poly: list[list[float]]) -> list[float]:
    if not poly:
        return [0.0, 0.0]
    area2 = signed_polygon_area(poly) * 2.0
    if abs(area2) < 1e-8:
        min_x, min_z, max_x, max_z = polygon_bounds(poly)
        return [_round((min_x + max_x) / 2.0), _round((min_z + max_z) / 2.0)]
    cx = cz = 0.0
    n = len(poly)
    for i in range(n):
        x1, z1 = poly[i]
        x2, z2 = poly[(i + 1) % n]
        f = x1 * z2 - x2 * z1
        cx += (x1 + x2) * f
        cz += (z1 + z2) * f
    return [_round(cx / (3.0 * area2)), _round(cz / (3.0 * area2))]


def _segments_intersect(p1: list[float], p2: list[float], p3: list[float], p4: list[float]) -> bool:
    def cross(a: list[float], b: list[float], c: list[float]) -> float:
        return (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])

    d1, d2 = cross(p3, p4, p1), cross(p3, p4, p2)
    d3, d4 = cross(p1, p2, p3), cross(p1, p2, p4)
    eps = 1e-6
    return ((d1 > eps and d2 < -eps) or (d1 < -eps and d2 > eps)) and (
        (d3 > eps and d4 < -eps) or (d3 < -eps and d4 > eps)
    )


def polygon_self_intersects(poly: list[list[float]]) -> bool:
    n = len(poly)
    if n < 4:
        return False
    for i in range(n):
        a1, a2 = poly[i], poly[(i + 1) % n]
        for j in range(i + 2, n):
            if i == 0 and j == n - 1:
                continue
            b1, b2 = poly[j], poly[(j + 1) % n]
            if _segments_intersect(a1, a2, b1, b2):
                return True
    return False


def point_in_polygon(pt: list[float], poly: list[list[float]], tol: float = 0.08) -> bool:
    if len(poly) < 3:
        return False
    px, pz = pt
    for i in range(len(poly)):
        ax, az = poly[i]
        bx, bz = poly[(i + 1) % len(poly)]
        dx, dz = bx - ax, bz - az
        l2 = dx * dx + dz * dz
        t = 0.0 if l2 < 1e-12 else max(0.0, min(1.0, ((px - ax) * dx + (pz - az) * dz) / l2))
        if math.hypot(px - (ax + dx * t), pz - (az + dz * t)) <= tol:
            return True
    inside = False
    j = len(poly) - 1
    for i in range(len(poly)):
        xi, zi = poly[i]
        xj, zj = poly[j]
        if ((zi > pz) != (zj > pz)) and (px < (xj - xi) * (pz - zi) / (zj - zi + 1e-15) + xi):
            inside = not inside
        j = i
    return inside


def validate_plan(plan: Any) -> dict[str, Any]:
    """Validate a schemaVersion 1.0 floor plan and return structured errors & warnings."""
    issues: list[dict[str, Any]] = []

    def add_issue(severity: str, code: str, path: str, message: str, suggestion: str, obj_id: str | None = None) -> None:
        item = {"severity": severity, "code": code, "path": path, "message": message, "suggestion": suggestion}
        if obj_id:
            item["objectId"] = obj_id
        issues.append(item)

    if not isinstance(plan, dict):
        add_issue("error", "INVALID_ROOT", "$", "Floor plan must be a JSON object.", "Provide an object matching schemaVersion 1.0.")
        return {"valid": False, "errorCount": 1, "warningCount": 0, "errors": issues, "warnings": [], "issues": issues}

    if plan.get("schemaVersion") != SCHEMA_VERSION:
        add_issue("error", "INVALID_SCHEMA_VERSION", "$.schemaVersion", f"Expected schemaVersion '{SCHEMA_VERSION}'.", f"Set schemaVersion to '{SCHEMA_VERSION}'.")
    if not isinstance(plan.get("id"), str) or not ID_RE.match(plan["id"]):
        add_issue("error", "INVALID_ID", "$.id", "Invalid plan id.", "Use 1-64 safe identifier characters.")
    if plan.get("units") != "m":
        add_issue("error", "INVALID_UNITS", "$.units", "Units must be 'm' (meters).", "Convert coordinates to meters and set units: 'm'.")

    floors = plan.get("floors")
    if not isinstance(floors, list) or not floors:
        add_issue("error", "MISSING_FLOORS", "$.floors", "Plan must contain at least one floor.", "Add at least one floor entry.")
        errors = [i for i in issues if i["severity"] == "error"]
        return {"valid": False, "errorCount": len(errors), "warningCount": 0, "errors": errors, "warnings": [], "issues": issues}

    if len(floors) > MAX_FLOORS:
        add_issue("error", "LIMIT_EXCEEDED", "$.floors", f"Too many floors ({len(floors)} > {MAX_FLOORS}).", "Reduce floor count.")

    seen_ids: dict[str, str] = {}

    def check_id(val: Any, path: str, label: str) -> bool:
        if not isinstance(val, str) or not ID_RE.match(val):
            add_issue("error", "INVALID_ID", path, f"{label} has invalid id {val!r}.", "Provide a valid unique ID.")
            return False
        if val in seen_ids:
            add_issue("error", "DUPLICATE_ID", path, f"Duplicate id '{val}' (already used at {seen_ids[val]}).", "Ensure every object ID is unique.", val)
            return False
        seen_ids[val] = path
        return True

    total_rooms = total_walls = total_openings = total_furniture = 0
    total_area = 0.0

    for fi, floor in enumerate(floors):
        fpath = f"$.floors[{fi}]"
        if not isinstance(floor, dict):
            add_issue("error", "INVALID_FLOOR", fpath, "Floor must be an object.", "Provide floor object.")
            continue
        check_id(floor.get("id"), f"{fpath}.id", "Floor")
        height = floor.get("height")
        if not isinstance(height, (int, float)) or not (1.5 <= height <= 10.0):
            add_issue("error", "INVALID_FLOOR_HEIGHT", f"{fpath}.height", f"Floor height {height!r} outside [1.5, 10.0]m.", "Set realistic height (e.g. 2.8).", floor.get("id"))

        rooms = floor.get("rooms") or []
        walls = floor.get("walls") or []
        openings = floor.get("openings") or []
        furniture = floor.get("furniture") or []
        total_rooms += len(rooms)
        total_walls += len(walls)
        total_openings += len(openings)
        total_furniture += len(furniture)

        room_polys: dict[str, list[list[float]]] = {}
        for ri, room in enumerate(rooms):
            rpath = f"{fpath}.rooms[{ri}]"
            if not isinstance(room, dict):
                add_issue("error", "INVALID_ROOM", rpath, "Room must be an object.", "Provide room object.")
                continue
            check_id(room.get("id"), f"{rpath}.id", "Room")
            poly = room.get("polygon")
            if not isinstance(poly, list) or len(poly) < 3 or not all(_is_point2d(p) for p in poly):
                add_issue("error", "INVALID_POLYGON", f"{rpath}.polygon", f"Room '{room.get('id')}' needs >=3 valid [x,z] vertices.", "Specify polygon coordinates in meters.", room.get("id"))
                continue
            if polygon_self_intersects(poly):
                add_issue("error", "SELF_INTERSECTING_POLYGON", f"{rpath}.polygon", f"Room '{room.get('id')}' polygon self-intersects.", "Order perimeter vertices cleanly.", room.get("id"))
                continue
            area = polygon_area(poly)
            if area < 0.25:
                add_issue("error", "DEGENERATE_AREA", f"{rpath}.polygon", f"Room '{room.get('id')}' area ({area:.3f} m²) is too small.", "Check coordinates are in meters.", room.get("id"))
                continue
            total_area += area
            if isinstance(room.get("id"), str):
                room_polys[room["id"]] = poly

        for wi, wall in enumerate(walls):
            wpath = f"{fpath}.walls[{wi}]"
            if isinstance(wall, dict):
                check_id(wall.get("id"), f"{wpath}.id", "Wall")
                if not (_is_point2d(wall.get("start")) and _is_point2d(wall.get("end"))):
                    add_issue("error", "INVALID_COORDINATE", wpath, "Wall requires valid start/end [x,z] points.", "Provide numeric [x,z] in meters.", wall.get("id"))

        for oi, op in enumerate(openings):
            opath = f"{fpath}.openings[{oi}]"
            if isinstance(op, dict):
                check_id(op.get("id"), f"{opath}.id", "Opening")
                if op.get("kind") not in {"door", "window", "opening"}:
                    add_issue("error", "INVALID_OPENING_KIND", f"{opath}.kind", f"Invalid opening kind {op.get('kind')!r}.", "Use door, window, or opening.", op.get("id"))

        for i, item in enumerate(furniture):
            ipath = f"{fpath}.furniture[{i}]"
            if not isinstance(item, dict):
                continue
            check_id(item.get("id"), f"{ipath}.id", "Furniture")
            pos = item.get("position")
            if not _is_point2d(pos):
                add_issue("error", "INVALID_COORDINATE", f"{ipath}.position", f"Furniture '{item.get('id')}' requires valid [x,z] position.", "Specify [x,z] meters.", item.get("id"))
                continue
            rid = item.get("roomId")
            if rid and rid in room_polys and not point_in_polygon(pos, room_polys[rid]):
                add_issue("error", "FURNITURE_OUTSIDE_ASSIGNED_ROOM", ipath, f"Furniture '{item.get('id')}' is outside room '{rid}'.", f"Move furniture inside '{rid}'.", item.get("id"))

    if total_rooms > MAX_ROOMS:
        add_issue("error", "LIMIT_EXCEEDED", "$.floors", f"Room count {total_rooms} exceeds limit {MAX_ROOMS}.", "Reduce room count.")
    if total_walls > MAX_WALLS:
        add_issue("error", "LIMIT_EXCEEDED", "$.floors", f"Wall count {total_walls} exceeds limit {MAX_WALLS}.", "Reduce wall count.")
    if total_openings > MAX_OPENINGS:
        add_issue("error", "LIMIT_EXCEEDED", "$.floors", f"Opening count {total_openings} exceeds limit {MAX_OPENINGS}.", "Reduce opening count.")
    if total_furniture > MAX_FURNITURE:
        add_issue("error", "LIMIT_EXCEEDED", "$.floors", f"Furniture count {total_furniture} exceeds limit {MAX_FURNITURE}.", "Reduce furniture count.")

    errors = [i for i in issues if i["severity"] == "error"]
    warnings = [i for i in issues if i["severity"] == "warning"]
    return {
        "valid": len(errors) == 0,
        "errorCount": len(errors),
        "warningCount": len(warnings),
        "errors": errors,
        "warnings": warnings,
        "issues": issues,
        "stats": {
            "floors": len(floors),
            "rooms": total_rooms,
            "walls": total_walls,
            "openings": total_openings,
            "furniture": total_furniture,
            "totalAreaM2": round(total_area, 2),
        },
    }


def summarize_plan(plan: dict[str, Any]) -> dict[str, Any]:
    """Low-token summary of a floor plan for AI assistants."""
    val = validate_plan(plan)
    floors_out = []
    for fl in plan.get("floors") or []:
        rooms_out = []
        for r in fl.get("rooms") or []:
            poly = r.get("polygon") or []
            b = polygon_bounds(poly) if len(poly) >= 3 else (0.0, 0.0, 0.0, 0.0)
            rooms_out.append(
                {
                    "id": r.get("id"),
                    "name": r.get("name"),
                    "type": r.get("type", "other"),
                    "areaM2": round(polygon_area(poly), 2),
                    "floorMaterial": r.get("floorMaterial", "light_oak"),
                    "bounds": [round(b[0], 2), round(b[1], 2), round(b[2] - b[0], 2), round(b[3] - b[1], 2)],
                }
            )
        floors_out.append(
            {
                "id": fl.get("id"),
                "name": fl.get("name"),
                "height": fl.get("height", 2.8),
                "rooms": rooms_out,
                "openingCount": len(fl.get("openings") or []),
                "furniture": [
                    {
                        "id": f.get("id"),
                        "type": f.get("type"),
                        "roomId": f.get("roomId"),
                        "position": f.get("position"),
                        "rotation": f.get("rotation", 0),
                    }
                    for f in (fl.get("furniture") or [])
                ],
                "deviceAnchors": [
                    {"id": a.get("id"), "name": a.get("name"), "kind": a.get("kind"), "roomId": a.get("roomId")}
                    for a in (fl.get("deviceAnchors") or [])
                ],
            }
        )
    meta = plan.get("metadata") or {}
    return {
        "schemaVersion": plan.get("schemaVersion", SCHEMA_VERSION),
        "id": plan.get("id"),
        "name": plan.get("name"),
        "theme": plan.get("theme", "natural"),
        "revision": meta.get("revision", 0),
        "scaleCalibrated": bool(meta.get("scaleCalibrated")),
        "estimatedDimensions": bool(meta.get("estimatedDimensions")),
        "uncertainItems": meta.get("uncertainItems") or [],
        "valid": val["valid"],
        "errorCount": val["errorCount"],
        "stats": val["stats"],
        "floors": floors_out,
    }


def repair_plan(raw_plan: dict[str, Any], snap_tolerance: float = 0.03) -> dict[str, Any]:
    """Safely auto-repair common AI modeling mistakes without inventing new rooms/furniture."""
    plan = deepcopy(raw_plan)
    repairs: list[dict[str, Any]] = []
    plan.setdefault("schemaVersion", SCHEMA_VERSION)
    plan.setdefault("units", "m")
    plan.setdefault("id", "home")

    seen: set[str] = set()

    def ensure_unique(obj: dict[str, Any], prefix: str) -> None:
        base = obj.get("id")
        if not isinstance(base, str) or not ID_RE.match(base):
            base = prefix
        if base not in seen:
            seen.add(base)
            if obj.get("id") != base:
                repairs.append({"action": "fix_id", "from": obj.get("id"), "to": base})
                obj["id"] = base
            return
        n = 2
        while f"{base}_{n}" in seen:
            n += 1
        nxt = f"{base}_{n}"
        seen.add(nxt)
        repairs.append({"action": "deduplicate_id", "from": obj.get("id"), "to": nxt})
        obj["id"] = nxt

    for fi, fl in enumerate(plan.get("floors") or []):
        ensure_unique(fl, f"floor_{fi + 1}")
        if not isinstance(fl.get("height"), (int, float)) or not (1.5 <= fl["height"] <= 10.0):
            fl["height"] = 2.8
            repairs.append({"action": "fix_floor_height", "objectId": fl["id"]})
        for k in ("rooms", "walls", "openings", "furniture", "deviceAnchors"):
            fl.setdefault(k, [])

        pool_x: list[float] = []
        pool_z: list[float] = []

        def snap(val: float, pool: list[float]) -> float:
            for existing in pool:
                if abs(val - existing) <= snap_tolerance:
                    return existing
            r = round(float(val), 3)
            pool.append(r)
            return r

        room_by_id: dict[str, dict[str, Any]] = {}
        for ri, r in enumerate(fl["rooms"]):
            ensure_unique(r, f"room_{ri + 1}")
            poly = r.get("polygon") or []
            if len(poly) >= 3:
                before = deepcopy(poly)
                snapped = [[snap(p[0], pool_x), snap(p[1], pool_z)] for p in poly]
                # Remove consecutive duplicates
                cleaned: list[list[float]] = []
                for p in snapped:
                    if not cleaned or math.hypot(p[0] - cleaned[-1][0], p[1] - cleaned[-1][1]) > 1e-4:
                        cleaned.append(p)
                if len(cleaned) > 1 and math.hypot(cleaned[0][0] - cleaned[-1][0], cleaned[0][1] - cleaned[-1][1]) <= 1e-4:
                    cleaned.pop()
                if len(cleaned) >= 3 and signed_polygon_area(cleaned) < 0:
                    cleaned.reverse()
                if cleaned != before and len(cleaned) >= 3:
                    r["polygon"] = cleaned
                    repairs.append({"action": "normalize_polygon", "objectId": r["id"]})
            room_by_id[r["id"]] = r

        for wi, w in enumerate(fl["walls"]):
            ensure_unique(w, f"wall_{wi + 1}")
        for oi, op in enumerate(fl["openings"]):
            ensure_unique(op, f"{op.get('kind', 'opening')}_{oi + 1}")
        for i, item in enumerate(fl["furniture"]):
            ensure_unique(item, f"furn_{i + 1}")
            pos = item.get("position")
            if not _is_point2d(pos):
                continue
            rid = item.get("roomId")
            room = room_by_id.get(rid) if rid else None
            if not room:
                for candidate in fl["rooms"]:
                    if point_in_polygon(pos, candidate.get("polygon") or []):
                        room = candidate
                        item["roomId"] = candidate["id"]
                        repairs.append({"action": "assign_furniture_room", "objectId": item["id"], "roomId": candidate["id"]})
                        break
            if room and not point_in_polygon(pos, room.get("polygon") or []):
                c = polygon_centroid(room["polygon"])
                repairs.append({"action": "nudge_furniture_inside", "objectId": item["id"], "from": pos, "to": c})
                item["position"] = c
        for ai, a in enumerate(fl["deviceAnchors"]):
            ensure_unique(a, f"anchor_{ai + 1}")

    val = validate_plan(plan)
    return {"plan": plan, "repairs": repairs, "repairCount": len(repairs), "validation": val}


def apply_operations(
    plan: dict[str, Any],
    operations: list[dict[str, Any]],
    *,
    dry_run: bool = False,
    expected_revision: int | None = None,
) -> dict[str, Any]:
    """Atomically apply a batch of modeling operations with rollback on any error."""
    cur_rev = int((plan.get("metadata") or {}).get("revision") or 0)
    if expected_revision is not None and cur_rev != expected_revision:
        return {
            "ok": False,
            "error": {
                "code": "REVISION_CONFLICT",
                "message": f"Expected revision {expected_revision}, but current revision is {cur_rev}.",
            },
        }

    working = deepcopy(plan)
    applied: list[dict[str, Any]] = []

    def _floor(fid: str | None) -> dict[str, Any]:
        floors = working.setdefault("floors", [])
        if not floors:
            raise ValueError("Plan has no floors.")
        if not fid:
            return floors[0]
        for fl in floors:
            if fl.get("id") == fid:
                return fl
        raise ValueError(f"Unknown floorId '{fid}'.")

    def _find(obj_id: str) -> tuple[dict[str, Any], str, list[dict[str, Any]], int] | None:
        for fl in working.get("floors", []):
            for key in ("rooms", "walls", "openings", "furniture", "deviceAnchors"):
                items = fl.get(key) or []
                for idx, item in enumerate(items):
                    if item.get("id") == obj_id:
                        return fl, key, items, idx
        return None

    try:
        for op in operations:
            kind = op.get("op")
            if kind == "add_floor":
                fid = op.get("id") or f"floor_{len(working['floors']) + 1}"
                working["floors"].append(
                    {
                        "id": fid,
                        "name": op.get("name") or fid,
                        "levelIndex": op.get("levelIndex", len(working["floors"])),
                        "height": op.get("height", 2.8),
                        "rooms": [],
                        "walls": [],
                        "openings": [],
                        "furniture": [],
                        "deviceAnchors": [],
                    }
                )
                applied.append({"op": kind, "objectId": fid})
            elif kind == "add_room":
                fl = _floor(op.get("floorId"))
                rid = op.get("id") or f"room_{len(fl.setdefault('rooms', [])) + 1}"
                poly = op.get("polygon")
                if not poly and isinstance(op.get("rect"), list) and len(op["rect"]) == 4:
                    x, z, w, d = op["rect"]
                    poly = [[x, z], [x + w, z], [x + w, z + d], [x, z + d]]
                if not poly:
                    raise ValueError(f"add_room '{rid}' requires polygon or rect.")
                room_doc: dict[str, Any] = {
                    "id": rid,
                    "name": op.get("name") or rid,
                    "type": op.get("type", "other"),
                    "polygon": poly,
                    "floorMaterial": op.get("floorMaterial", "light_oak"),
                    "wallMaterial": op.get("wallMaterial", "warm_white"),
                }
                for opt_k in ("openSides", "haAreaId", "aliases", "uncertain", "notes"):
                    if opt_k in op:
                        room_doc[opt_k] = op[opt_k]
                fl["rooms"].append(room_doc)
                applied.append({"op": kind, "objectId": rid})
            elif kind == "update_room":
                hit = _find(op.get("roomId") or op.get("id", ""))
                if not hit or hit[1] != "rooms":
                    raise ValueError(f"Room '{op.get('roomId') or op.get('id')}' not found.")
                room = hit[2][hit[3]]
                for k in ("name", "type", "polygon", "floorMaterial", "wallMaterial", "openSides", "haAreaId", "aliases", "uncertain", "notes"):
                    if k in op:
                        room[k] = op[k]
                applied.append({"op": kind, "objectId": room["id"]})
            elif kind == "expand_room":
                hit = _find(op.get("roomId") or op.get("id", ""))
                if not hit or hit[1] != "rooms":
                    raise ValueError(f"Room '{op.get('roomId') or op.get('id')}' not found.")
                fl, _, _, idx = hit
                room = fl["rooms"][idx]
                direction = op.get("direction")
                delta = float(op.get("delta", op.get("amount", 0)))
                if direction not in ("east", "west", "north", "south"):
                    raise ValueError("expand_room requires direction in east|west|north|south.")
                min_x, min_z, max_x, max_z = polygon_bounds(room["polygon"])
                axis = 0 if direction in ("east", "west") else 1
                sign = 1 if direction in ("east", "south") else -1
                old_edge = max_x if direction == "east" else min_x if direction == "west" else max_z if direction == "south" else min_z
                new_edge = _round(old_edge + sign * delta)
                tol = 0.04
                room["polygon"] = [
                    [new_edge if (axis == 0 and abs(p[0] - old_edge) <= tol) else p[0], new_edge if (axis == 1 and abs(p[1] - old_edge) <= tol) else p[1]]
                    for p in room["polygon"]
                ]
                if op.get("adjustAdjacent", True):
                    for other in fl.get("rooms") or []:
                        if other["id"] == room["id"]:
                            continue
                        ox0, oz0, ox1, oz1 = polygon_bounds(other["polygon"])
                        perp_ok = (min(max_z, oz1) - max(min_z, oz0) > 0.05) if axis == 0 else (min(max_x, ox1) - max(min_x, ox0) > 0.05)
                        if not perp_ok:
                            continue
                        next_poly = []
                        for p in other["polygon"]:
                            perp = p[1 - axis]
                            in_span = (min_z - tol <= perp <= max_z + tol) if axis == 0 else (min_x - tol <= perp <= max_x + tol)
                            if in_span and abs(p[axis] - old_edge) <= tol:
                                np = list(p)
                                np[axis] = new_edge
                                next_poly.append(np)
                            else:
                                next_poly.append(p)
                        other["polygon"] = next_poly
                    for o in fl.get("openings") or []:
                        if isinstance(o.get("from"), list) and isinstance(o.get("to"), list):
                            if abs(o["from"][axis] - old_edge) <= tol and abs(o["to"][axis] - old_edge) <= tol:
                                o["from"] = list(o["from"])
                                o["to"] = list(o["to"])
                                o["from"][axis] = new_edge
                                o["to"][axis] = new_edge
                                o.pop("wallId", None)
                                o.pop("offset", None)
                applied.append({"op": kind, "objectId": room["id"], "direction": direction, "delta": delta, "newEdge": new_edge})
            elif kind == "add_wall":
                fl = _floor(op.get("floorId"))
                wid = op.get("id") or f"wall_{len(fl.setdefault('walls', [])) + 1}"
                entry = {k: v for k, v in op.items() if k not in ("op", "floorId")}
                entry["id"] = wid
                entry.setdefault("kind", "partition")
                fl["walls"].append(entry)
                applied.append({"op": kind, "objectId": wid})
            elif kind == "update_wall":
                hit = _find(op.get("wallId") or op.get("id", ""))
                if not hit or hit[1] != "walls":
                    raise ValueError(f"Wall '{op.get('wallId') or op.get('id')}' not found.")
                wall = hit[2][hit[3]]
                for k in ("start", "end", "thickness", "height", "kind", "material", "uncertain", "notes"):
                    if k in op:
                        wall[k] = op[k]
                applied.append({"op": kind, "objectId": wall["id"]})
            elif kind in ("add_door", "add_window", "add_opening"):
                fl = _floor(op.get("floorId"))
                okind = "door" if kind == "add_door" else "window" if kind == "add_window" else op.get("kind", "opening")
                oid = op.get("id") or f"{okind}_{len(fl.setdefault('openings', [])) + 1}"
                entry = {k: v for k, v in op.items() if k not in ("op", "floorId")}
                entry["id"] = oid
                entry["kind"] = okind
                fl["openings"].append(entry)
                applied.append({"op": kind, "objectId": oid})
            elif kind == "update_opening":
                hit = _find(op.get("openingId") or op.get("id", ""))
                if not hit or hit[1] != "openings":
                    raise ValueError(f"Opening '{op.get('openingId') or op.get('id')}' not found.")
                o = hit[2][hit[3]]
                for k in ("kind", "subtype", "wallId", "offset", "width", "from", "to", "sillHeight", "height", "swing", "bayDepth", "material", "uncertain", "notes"):
                    if k in op:
                        o[k] = op[k]
                applied.append({"op": kind, "objectId": o["id"]})
            elif kind == "add_furniture":
                fl = _floor(op.get("floorId"))
                fid = op.get("id") or f"{op.get('type', 'furn')}_{len(fl.setdefault('furniture', [])) + 1}"
                entry = {k: v for k, v in op.items() if k not in ("op", "floorId")}
                entry["id"] = fid
                fl["furniture"].append(entry)
                applied.append({"op": kind, "objectId": fid})
            elif kind in ("move_furniture", "rotate_furniture", "resize_furniture", "update_furniture"):
                hit = _find(op.get("furnitureId") or op.get("id", ""))
                if not hit or hit[1] != "furniture":
                    raise ValueError(f"Furniture '{op.get('furnitureId') or op.get('id')}' not found.")
                item = hit[2][hit[3]]
                if kind == "move_furniture":
                    if "position" in op:
                        item["position"] = op["position"]
                    elif "delta" in op:
                        item["position"] = [_round(item["position"][0] + op["delta"][0]), _round(item["position"][1] + op["delta"][1])]
                elif kind == "rotate_furniture":
                    if "rotation" in op:
                        item["rotation"] = op["rotation"] % 360
                    elif "delta" in op:
                        item["rotation"] = (item.get("rotation", 0) + op["delta"]) % 360
                elif kind == "resize_furniture":
                    dims = item.setdefault("dimensions", {})
                    src = op.get("dimensions") or op
                    for dim in ("width", "depth", "height"):
                        if dim in src:
                            dims[dim] = src[dim]
                else:
                    for k in ("type", "subtype", "name", "roomId", "position", "elevation", "rotation", "dimensions", "material", "color", "tags", "uncertain", "notes"):
                        if k in op:
                            item[k] = op[k]
                applied.append({"op": kind, "objectId": item["id"]})
            elif kind == "clear_furniture":
                removed = 0
                target_floors = [_floor(op["floorId"])] if op.get("floorId") else working.get("floors", [])
                for fl in target_floors:
                    before = len(fl.get("furniture") or [])
                    kept = []
                    for item in fl.get("furniture") or []:
                        if op.get("roomId") and item.get("roomId") != op["roomId"]:
                            kept.append(item)
                            continue
                        if op.get("decorativeOnly"):
                            is_decor = item.get("type") in DECORATIVE_TYPES or "decorative" in (item.get("tags") or [])
                            if not is_decor:
                                kept.append(item)
                            continue
                        if op.get("types") and item.get("type") not in op["types"]:
                            kept.append(item)
                            continue
                    fl["furniture"] = kept
                    removed += before - len(kept)
                applied.append({"op": kind, "removedCount": removed})
            elif kind == "add_device_anchor":
                fl = _floor(op.get("floorId"))
                aid = op.get("id") or f"{op.get('roomId', 'dev')}_{op.get('kind', 'light')}_{len(fl.setdefault('deviceAnchors', [])) + 1}"
                entry = {k: v for k, v in op.items() if k not in ("op", "floorId")}
                entry["id"] = aid
                fl["deviceAnchors"].append(entry)
                applied.append({"op": kind, "objectId": aid})
            elif kind == "set_floor_material":
                mat = op.get("material")
                if not mat:
                    raise ValueError("set_floor_material requires 'material'.")
                rid = op.get("roomId")
                for fl in working.get("floors", []):
                    for r in fl.get("rooms", []):
                        if rid and r.get("id") != rid:
                            continue
                        r["floorMaterial"] = mat
                applied.append({"op": kind, "material": mat})
            elif kind == "set_theme":
                working["theme"] = op.get("theme", "natural")
                applied.append({"op": kind, "theme": working["theme"]})
            elif kind == "calibrate_scale":
                factor = op.get("factor")
                if factor is None and op.get("currentLengthMeters") and op.get("realLengthMeters"):
                    factor = float(op["realLengthMeters"]) / float(op["currentLengthMeters"])
                factor = float(factor)
                if not (0.05 < factor <= 20.0):
                    raise ValueError(f"Invalid scale factor: {factor}")
                for fl in working.get("floors", []):
                    for r in fl.get("rooms") or []:
                        r["polygon"] = [[_round(p[0] * factor), _round(p[1] * factor)] for p in r.get("polygon") or []]
                    for w in fl.get("walls") or []:
                        w["start"] = [_round(w["start"][0] * factor), _round(w["start"][1] * factor)]
                        w["end"] = [_round(w["end"][0] * factor), _round(w["end"][1] * factor)]
                    for o in fl.get("openings") or []:
                        if isinstance(o.get("from"), list):
                            o["from"] = [_round(o["from"][0] * factor), _round(o["from"][1] * factor)]
                        if isinstance(o.get("to"), list):
                            o["to"] = [_round(o["to"][0] * factor), _round(o["to"][1] * factor)]
                        if isinstance(o.get("offset"), (int, float)):
                            o["offset"] = _round(o["offset"] * factor)
                        if isinstance(o.get("width"), (int, float)):
                            o["width"] = _round(o["width"] * factor)
                    for item in fl.get("furniture") or []:
                        if isinstance(item.get("position"), list):
                            item["position"] = [_round(item["position"][0] * factor), _round(item["position"][1] * factor)]
                    for a in fl.get("deviceAnchors") or []:
                        if isinstance(a.get("position"), list):
                            a["position"] = [_round(a["position"][0] * factor), _round(a["position"][1] * factor)]
                meta = working.setdefault("metadata", {})
                meta["scaleCalibrated"] = True
                meta["estimatedDimensions"] = False
                applied.append({"op": kind, "factor": _round(factor, 5)})
            elif kind == "remove_object":
                oid = op.get("objectId") or op.get("id", "")
                hit = _find(oid)
                if not hit:
                    raise ValueError(f"Object '{oid}' not found.")
                hit[2].pop(hit[3])
                applied.append({"op": kind, "objectId": oid})
            else:
                raise ValueError(f"Unsupported operation '{kind}'.")
    except Exception as err:
        return {
            "ok": False,
            "rolledBack": True,
            "error": {"code": "OPERATION_FAILED", "message": str(err)},
        }

    validation = validate_plan(working)
    if not dry_run:
        meta = working.setdefault("metadata", {})
        meta["revision"] = cur_rev + 1
        meta["updatedAt"] = datetime.now(timezone.utc).isoformat()
    return {
        "ok": True,
        "dryRun": dry_run,
        "revision": cur_rev if dry_run else working["metadata"]["revision"],
        "appliedCount": len(applied),
        "results": applied,
        "plan": working,
        "validation": validation,
    }
