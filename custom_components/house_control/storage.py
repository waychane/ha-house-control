"""Persistent Home Assistant storage for House Control floor plans, drafts, revisions, and entity bindings.

Broadcasts `house_control_plan_updated` on `hass.bus` whenever any draft, published plan,
or binding changes so both the HA Sidebar Studio and `<ha-house-control>` cards auto-refresh live.
"""

from __future__ import annotations

from copy import deepcopy
from datetime import datetime, timezone
import re
from typing import Any

from homeassistant.core import HomeAssistant
from homeassistant.helpers.storage import Store

from .const import (
    EVENT_PLAN_UPDATED,
    MAX_REVISIONS_PER_PLAN,
    MAX_UNDO_PER_PLAN,
    SCHEMA_VERSION,
    STORAGE_KEY,
    STORAGE_VERSION,
)
from .validation import sanitize_plan, validate_plan

SAFE_ID_RE = re.compile(r"^[a-zA-Z0-9][a-zA-Z0-9_.-]{0,63}$")


def _assert_safe_id(value: str, label: str = "plan_id") -> None:
    if not isinstance(value, str) or not SAFE_ID_RE.match(value) or ".." in value:
        raise ValueError(f"Invalid {label}: {value!r}")


class HouseControlStore:
    """Separates published plans, drafts, revision snapshots, undo history, and entity bindings."""

    def __init__(self, hass: HomeAssistant) -> None:
        self._hass = hass
        self._store: Store[dict[str, Any]] = Store(hass, STORAGE_VERSION, STORAGE_KEY)
        self._data: dict[str, Any] = {
            "published": {},
            "drafts": {},
            "revisions": {},
            "undo": {},
            "bindings": {},
        }

    async def async_load(self) -> None:
        loaded = await self._store.async_load()
        if isinstance(loaded, dict):
            for key in ("published", "drafts", "revisions", "undo", "bindings"):
                if isinstance(loaded.get(key), dict):
                    self._data[key] = loaded[key]

    async def _async_persist(self, plan_id: str | None = None, action: str = "updated") -> None:
        await self._store.async_save(self._data)
        bus = getattr(self._hass, "bus", None)
        if bus is not None and hasattr(bus, "async_fire"):
            bus.async_fire(
                EVENT_PLAN_UPDATED,
                {"plan_id": plan_id, "action": action, "timestamp": datetime.now(timezone.utc).isoformat()},
            )

    def list_plans(self) -> list[dict[str, Any]]:
        ids = sorted(set(self._data["published"].keys()) | set(self._data["drafts"].keys()))
        result = []
        for pid in ids:
            pub = self._data["published"].get(pid)
            draft = self._data["drafts"].get(pid)
            active = draft or pub or {}
            result.append(
                {
                    "id": pid,
                    "name": active.get("name", pid),
                    "hasPublished": pub is not None,
                    "hasDraft": draft is not None,
                    "publishedRevision": (pub.get("metadata") or {}).get("revision") if pub else None,
                    "draftRevision": (draft.get("metadata") or {}).get("revision") if draft else None,
                    "floorCount": len(active.get("floors") or []),
                    "updatedAt": (active.get("metadata") or {}).get("updatedAt"),
                }
            )
        return result

    def get_plan(self, plan_id: str, target: str = "auto") -> dict[str, Any] | None:
        _assert_safe_id(plan_id)
        draft = self._data["drafts"].get(plan_id)
        pub = self._data["published"].get(plan_id)
        if target == "draft":
            return {"plan": deepcopy(draft), "source": "draft", "hasDraft": True, "hasPublished": pub is not None} if draft else None
        if target == "published":
            return {"plan": deepcopy(pub), "source": "published", "hasDraft": draft is not None, "hasPublished": True} if pub else None
        if draft:
            return {"plan": deepcopy(draft), "source": "draft", "hasDraft": True, "hasPublished": pub is not None}
        if pub:
            return {"plan": deepcopy(pub), "source": "published", "hasDraft": False, "hasPublished": True}
        return None

    async def async_create_plan(
        self,
        plan_id: str,
        name: str,
        *,
        height: float = 2.8,
        floor_name: str = "一层",
        theme: str = "natural",
    ) -> dict[str, Any]:
        _assert_safe_id(plan_id)
        if plan_id in self._data["published"] or plan_id in self._data["drafts"]:
            raise ValueError(f"Plan '{plan_id}' already exists.")
        now = datetime.now(timezone.utc).isoformat()
        plan = {
            "schemaVersion": SCHEMA_VERSION,
            "id": plan_id,
            "name": name or plan_id,
            "units": "m",
            "coordinateSystem": {
                "origin": "north_west",
                "xAxis": "east",
                "zAxis": "south",
                "yAxis": "up",
                "rotationDirection": "ccw_from_south",
            },
            "theme": theme,
            "camera": {"azimuth": 32, "elevation": 48, "mode": "isometric"},
            "floors": [
                {
                    "id": "floor_1",
                    "name": floor_name,
                    "levelIndex": 0,
                    "height": height,
                    "rooms": [],
                    "walls": [],
                    "openings": [],
                    "furniture": [],
                    "deviceAnchors": [],
                }
            ],
            "metadata": {
                "source": "ha_mcp",
                "scaleCalibrated": False,
                "estimatedDimensions": True,
                "uncertainItems": [],
                "assumptions": [],
                "revision": 1,
                "createdAt": now,
                "updatedAt": now,
            },
        }
        return await self.async_save_draft(plan_id, plan, reason="create_plan")

    async def async_save_draft(self, plan_id: str, raw_plan: dict[str, Any], reason: str = "save_draft") -> dict[str, Any]:
        _assert_safe_id(plan_id)
        plan = sanitize_plan(deepcopy(raw_plan))
        plan["id"] = plan_id
        plan.setdefault("schemaVersion", SCHEMA_VERSION)
        plan.setdefault("units", "m")

        prev = self._data["drafts"].get(plan_id) or self._data["published"].get(plan_id)
        if prev is not None:
            stack = self._data["undo"].setdefault(plan_id, [])
            stack.append(deepcopy(prev))
            if len(stack) > MAX_UNDO_PER_PLAN:
                del stack[:-MAX_UNDO_PER_PLAN]

        prev_rev = int(((prev or {}).get("metadata") or {}).get("revision") or 0)
        meta = plan.setdefault("metadata", {})
        meta["revision"] = max(prev_rev + 1, int(meta.get("revision") or 1))
        meta["updatedAt"] = datetime.now(timezone.utc).isoformat()

        self._data["drafts"][plan_id] = plan
        rev_id = self._record_revision(plan_id, plan, reason)
        await self._async_persist(plan_id, action="draft_saved")
        return {"plan": deepcopy(plan), "revision": meta["revision"], "revisionId": rev_id}

    async def async_publish_plan(self, plan_id: str, *, confirm: bool = False) -> dict[str, Any]:
        _assert_safe_id(plan_id)
        if confirm is not True:
            return {
                "published": False,
                "error": {
                    "code": "CONFIRMATION_REQUIRED",
                    "message": "Publishing requires explicit user confirmation (confirm=true).",
                },
            }
        draft = self._data["drafts"].get(plan_id)
        if not draft:
            return {"published": False, "error": {"code": "NO_DRAFT", "message": f"No draft exists for '{plan_id}'."}}
        validation = validate_plan(draft)
        if not validation["valid"]:
            return {"published": False, "error": {"code": "VALIDATION_FAILED", "message": "Fix validation errors before publishing."}, "validation": validation}

        pub = deepcopy(draft)
        meta = pub.setdefault("metadata", {})
        meta["revision"] = int(meta.get("revision") or 0) + 1
        meta["updatedAt"] = datetime.now(timezone.utc).isoformat()
        self._data["published"][plan_id] = pub
        self._data["drafts"].pop(plan_id, None)
        self._data["undo"].pop(plan_id, None)
        rev_id = self._record_revision(plan_id, pub, "publish")
        await self._async_persist(plan_id, action="published")
        return {"published": True, "planId": plan_id, "revision": meta["revision"], "revisionId": rev_id}

    async def async_discard_draft(self, plan_id: str) -> dict[str, Any]:
        _assert_safe_id(plan_id)
        existed = self._data["drafts"].pop(plan_id, None) is not None
        self._data["undo"].pop(plan_id, None)
        if existed:
            await self._async_persist(plan_id, action="draft_discarded")
        return {"discarded": existed, "planId": plan_id}

    async def async_undo_draft(self, plan_id: str) -> dict[str, Any]:
        _assert_safe_id(plan_id)
        stack = self._data["undo"].get(plan_id) or []
        if not stack:
            raise ValueError(f"No undo history for draft '{plan_id}'.")
        restored = stack.pop()
        self._data["drafts"][plan_id] = restored
        await self._async_persist(plan_id, action="draft_undone")
        return {"plan": deepcopy(restored), "remainingUndo": len(stack)}

    def list_revisions(self, plan_id: str) -> list[dict[str, Any]]:
        _assert_safe_id(plan_id)
        revs = self._data["revisions"].get(plan_id) or []
        return [
            {
                "revisionId": r["revisionId"],
                "planRevision": r["planRevision"],
                "reason": r["reason"],
                "createdAt": r["createdAt"],
            }
            for r in reversed(revs)
        ]

    async def async_restore_revision(self, plan_id: str, revision_id: str) -> dict[str, Any]:
        _assert_safe_id(plan_id)
        for rec in self._data["revisions"].get(plan_id) or []:
            if rec["revisionId"] == revision_id:
                return await self.async_save_draft(plan_id, rec["plan"], reason=f"restore:{revision_id}")
        raise ValueError(f"Revision '{revision_id}' not found for plan '{plan_id}'.")

    def get_bindings(self, plan_id: str) -> dict[str, Any]:
        _assert_safe_id(plan_id)
        return deepcopy(
            self._data["bindings"].get(
                plan_id,
                {"planId": plan_id, "areaBindings": {}, "entityBindings": {}, "updatedAt": None},
            )
        )

    async def async_save_bindings(self, plan_id: str, area_bindings: dict[str, str], entity_bindings: dict[str, str]) -> dict[str, Any]:
        _assert_safe_id(plan_id)
        record = {
            "planId": plan_id,
            "areaBindings": dict(area_bindings),
            "entityBindings": dict(entity_bindings),
            "updatedAt": datetime.now(timezone.utc).isoformat(),
        }
        self._data["bindings"][plan_id] = record
        await self._async_persist(plan_id, action="bindings_saved")
        return deepcopy(record)

    def _record_revision(self, plan_id: str, plan: dict[str, Any], reason: str) -> str:
        revs = self._data["revisions"].setdefault(plan_id, [])
        rev_id = f"rev_{len(revs) + 1:04d}"
        revs.append(
            {
                "revisionId": rev_id,
                "planRevision": (plan.get("metadata") or {}).get("revision", len(revs) + 1),
                "reason": reason,
                "createdAt": datetime.now(timezone.utc).isoformat(),
                "plan": deepcopy(plan),
            }
        )
        if len(revs) > MAX_REVISIONS_PER_PLAN:
            del revs[:-MAX_REVISIONS_PER_PLAN]
        return rev_id
