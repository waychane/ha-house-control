"""Pure-Python floor plan validator and transactional operation engine for Home Assistant.

Mirrors the JavaScript schemaVersion 1.0 rules so Home Assistant can validate, patch,
and repair floor plans locally without requiring a Node.js runtime on the HA host.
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


def _is_point2d(pt: Any) -> bool:
    return (
        isinstance(pt, list)
        and len(pt) == 2
        and all(isinstance(v, (int, float)) and math.isfinite(v) and abs(v) <= 500 for v in pt)
    )


def polygon_area(poly: list[list[float]]) -> float:
    if len(poly) < 3:
        return 0.0
    total = 0.0
    n = len(poly)
    for i in range(n):
        x1, z1 = poly[i]
        x2, z2 = poly[(i + 1) % n]
        total += x1 * z2 - x2 * z1
    return abs(total) / 2.0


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
    # Boundary tolerance check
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
            area = polygon_area(poly)
            if area < 0.25:
                add_issue("error", "DEGENERATE_AREA", f"{rpath}.polygon", f"Room '{room.get('id')}' area ({area:.3f} m²) is too small.", "Check coordinates are in meters.", room.get("id"))
                continue
            if polygon_self_intersects(poly):
                add_issue("error", "SELF_INTERSECTING_POLYGON", f"{rpath}.polygon", f"Room '{room.get('id')}' polygon self-intersects.", "Order perimeter vertices cleanly.", room.get("id"))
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


def apply_operations(
    plan: dict[str, Any],
    operations: list[dict[str, Any]],
    *,
    dry_run: bool = False,
    expected_revision: int | None = None,
) -> dict[str, Any]:
    """Atomically apply a list of modeling operations with rollback on any error."""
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
                fl["rooms"].append(
                    {
                        "id": rid,
                        "name": op.get("name") or rid,
                        "type": op.get("type", "other"),
                        "polygon": poly,
                        "floorMaterial": op.get("floorMaterial", "light_oak"),
                        "wallMaterial": op.get("wallMaterial", "warm_white"),
                    }
                )
                applied.append({"op": kind, "objectId": rid})
            elif kind == "update_room":
                hit = _find(op.get("roomId") or op.get("id", ""))
                if not hit or hit[1] != "rooms":
                    raise ValueError(f"Room '{op.get('roomId') or op.get('id')}' not found.")
                room = hit[2][hit[3]]
                for k in ("name", "type", "polygon", "floorMaterial", "wallMaterial", "haAreaId", "uncertain", "notes"):
                    if k in op:
                        room[k] = op[k]
                applied.append({"op": kind, "objectId": room["id"]})
            elif kind in ("add_door", "add_window", "add_opening"):
                fl = _floor(op.get("floorId"))
                okind = "door" if kind == "add_door" else "window" if kind == "add_window" else op.get("kind", "opening")
                oid = op.get("id") or f"{okind}_{len(fl.setdefault('openings', [])) + 1}"
                entry = {k: v for k, v in op.items() if k not in ("op", "floorId")}
                entry["id"] = oid
                entry["kind"] = okind
                fl["openings"].append(entry)
                applied.append({"op": kind, "objectId": oid})
            elif kind == "add_furniture":
                fl = _floor(op.get("floorId"))
                fid = op.get("id") or f"{op.get('type', 'furn')}_{len(fl.setdefault('furniture', [])) + 1}"
                entry = {k: v for k, v in op.items() if k not in ("op", "floorId")}
                entry["id"] = fid
                fl["furniture"].append(entry)
                applied.append({"op": kind, "objectId": fid})
            elif kind in ("move_furniture", "rotate_furniture", "resize_furniture"):
                hit = _find(op.get("furnitureId") or op.get("id", ""))
                if not hit or hit[1] != "furniture":
                    raise ValueError(f"Furniture '{op.get('furnitureId') or op.get('id')}' not found.")
                item = hit[2][hit[3]]
                if kind == "move_furniture":
                    if "position" in op:
                        item["position"] = op["position"]
                    elif "delta" in op:
                        item["position"] = [round(item["position"][0] + op["delta"][0], 4), round(item["position"][1] + op["delta"][1], 4)]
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
                applied.append({"op": kind, "objectId": item["id"]})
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
