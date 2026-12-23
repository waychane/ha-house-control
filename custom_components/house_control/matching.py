"""Home Assistant Registry reader and bilingual CN/EN room/entity matching suggestions."""

from __future__ import annotations

import re
from typing import Any

from homeassistant.core import HomeAssistant
from homeassistant.helpers import (
    area_registry as ar,
    device_registry as dr,
    entity_registry as er,
    floor_registry as fr,
)

LINKABLE_DOMAINS = {
    "light",
    "switch",
    "climate",
    "cover",
    "media_player",
    "vacuum",
    "camera",
    "fan",
    "sensor",
    "binary_sensor",
}

ROOM_SYNONYMS: dict[str, list[str]] = {
    "living_room": ["living room", "living", "lounge", "客厅", "起居室", "大厅"],
    "dining_room": ["dining room", "dining", "餐厅", "饭厅"],
    "kitchen": ["kitchen", "厨房", "中厨", "西厨"],
    "open_kitchen": ["open kitchen", "开放式厨房", "餐厨"],
    "master_bedroom": ["master bedroom", "main bedroom", "primary bedroom", "主卧", "主人房", "主卧室"],
    "bedroom": ["bedroom", "guest bedroom", "second bedroom", "卧室", "次卧", "客卧"],
    "kids_room": ["kids room", "children room", "nursery", "儿童房", "小孩房"],
    "study": ["study", "office", "home office", "书房", "工作室"],
    "bathroom": ["bathroom", "bath", "restroom", "toilet", "wc", "卫生间", "浴室", "洗手间", "主卫", "客卫"],
    "balcony": ["balcony", "terrace", "阳台", "露台"],
    "hallway": ["hallway", "corridor", "hall", "走廊", "过道"],
    "entryway": ["entryway", "entry", "foyer", "玄关", "入户"],
    "storage": ["storage", "closet", "储物间", "储藏室"],
    "laundry": ["laundry", "utility", "洗衣房", "家政间"],
}


def _norm(text: str | None) -> str:
    return re.sub(r"\s+", " ", re.sub(r"[_\-./]+", " ", (text or "").lower())).strip()


def read_ha_context(hass: HomeAssistant) -> dict[str, Any]:
    """Read Floor, Area, Device, and Entity registries from Home Assistant (read-only)."""
    floors_reg = fr.async_get(hass)
    areas_reg = ar.async_get(hass)
    devices_reg = dr.async_get(hass)
    entities_reg = er.async_get(hass)

    entities: list[dict[str, Any]] = []
    for entry in entities_reg.entities.values():
        if entry.domain not in LINKABLE_DOMAINS or entry.disabled_by or entry.hidden_by:
            continue
        area_id = entry.area_id
        if not area_id and entry.device_id:
            dev = devices_reg.async_get(entry.device_id)
            area_id = dev.area_id if dev else None
        state = hass.states.get(entry.entity_id)
        name = (state.name if state else None) or entry.name or entry.original_name or entry.entity_id
        entities.append(
            {
                "entity_id": entry.entity_id,
                "domain": entry.domain,
                "name": name,
                "area_id": area_id,
            }
        )

    return {
        "floors": [
            {"floor_id": f.floor_id, "name": f.name, "level": f.level}
            for f in sorted(floors_reg.async_list_floors(), key=lambda x: (x.level is None, x.level or 0))
        ],
        "areas": [
            {
                "area_id": a.id,
                "name": a.name,
                "floor_id": a.floor_id,
                "aliases": list(getattr(a, "aliases", []) or []),
            }
            for a in sorted(areas_reg.async_list_areas(), key=lambda x: x.name)
        ],
        "entities": sorted(entities, key=lambda e: e["entity_id"]),
    }


def _synonym_groups(text: str, room_type: str | None = None) -> set[str]:
    norm = _norm(text)
    out: set[str] = set()
    if room_type and room_type in ROOM_SYNONYMS:
        out.add(room_type)
    if len(norm) < 2:
        return out
    for key, terms in ROOM_SYNONYMS.items():
        if any(norm == t or t in norm or norm in t for t in terms):
            out.add(key)
    return out


def score_room_area(room: dict[str, Any], area: dict[str, Any]) -> float:
    if room.get("haAreaId") and room["haAreaId"] == area.get("area_id"):
        return 1.0
    r_names = [_norm(room.get("name")), _norm(room.get("id"))] + [_norm(a) for a in (room.get("aliases") or [])]
    a_names = [_norm(area.get("name")), _norm(area.get("area_id"))] + [_norm(a) for a in (area.get("aliases") or [])]
    r_names = [x for x in r_names if x]
    a_names = [x for x in a_names if x]

    for rn in r_names:
        for an in a_names:
            if rn == an:
                return 0.98
    for rn in r_names:
        for an in a_names:
            if len(rn) >= 2 and len(an) >= 2 and (rn in an or an in rn):
                return 0.86

    rg: set[str] = set()
    for rn in r_names:
        rg |= _synonym_groups(rn, room.get("type"))
    ag: set[str] = set()
    for an in a_names:
        ag |= _synonym_groups(an)
    if rg & ag:
        return 0.82
    return 0.0


def suggest_bindings(plan: dict[str, Any], ha_context: dict[str, Any]) -> dict[str, Any]:
    """Produce non-authoritative room/area and entity binding suggestions."""
    areas = ha_context.get("areas") or []
    entities = ha_context.get("entities") or []
    by_area: dict[str, list[dict[str, Any]]] = {}
    for ent in entities:
        if ent.get("area_id"):
            by_area.setdefault(ent["area_id"], []).append(ent)

    room_matches = []
    entity_suggestions = []

    for floor in plan.get("floors") or []:
        for room in floor.get("rooms") or []:
            scored = sorted(
                ((area, score_room_area(room, area)) for area in areas),
                key=lambda x: x[1],
                reverse=True,
            )
            top_area, top_score = scored[0] if scored else (None, 0.0)
            matched_id = top_area["area_id"] if top_area and top_score >= 0.6 else None
            room_matches.append(
                {
                    "floorId": floor.get("id"),
                    "roomId": room.get("id"),
                    "roomName": room.get("name"),
                    "suggestedHaAreaId": matched_id,
                    "suggestedHaAreaName": top_area["name"] if matched_id else None,
                    "confidence": round(top_score, 2),
                }
            )
            if not matched_id:
                continue
            anchors = [a for a in (floor.get("deviceAnchors") or []) if a.get("roomId") == room.get("id")]
            used: set[str] = set()
            for ent in by_area.get(matched_id, []):
                matched_anchor = next(
                    (a for a in anchors if a["id"] not in used and a.get("kind") == ent["domain"]),
                    None,
                )
                if matched_anchor:
                    used.add(matched_anchor["id"])
                    entity_suggestions.append(
                        {
                            "anchorId": matched_anchor["id"],
                            "roomId": room.get("id"),
                            "haAreaId": matched_id,
                            "entityId": ent["entity_id"],
                            "entityName": ent.get("name"),
                            "domain": ent["domain"],
                            "requiresConfirmation": True,
                            "status": "matched_existing_anchor",
                        }
                    )
                else:
                    poly = room.get("polygon") or [[0, 0]]
                    cx = round(sum(p[0] for p in poly) / len(poly), 2)
                    cz = round(sum(p[1] for p in poly) / len(poly), 2)
                    entity_suggestions.append(
                        {
                            "anchorId": None,
                            "roomId": room.get("id"),
                            "haAreaId": matched_id,
                            "entityId": ent["entity_id"],
                            "entityName": ent.get("name"),
                            "domain": ent["domain"],
                            "suggestedPosition": [cx, cz],
                            "requiresConfirmation": True,
                            "status": "suggested_default_position",
                        }
                    )

    return {
        "roomMatches": room_matches,
        "entitySuggestions": entity_suggestions,
        "note": "Suggestions only. Confirm bindings explicitly before enabling live Home Assistant device control.",
    }
