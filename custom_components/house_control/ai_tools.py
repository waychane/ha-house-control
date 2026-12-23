"""Official Home Assistant LLM API / AI Tools for House Control (Full Path-A Parity).

Registers `HouseControlLLMAPI` (`house_control`) via `llm.async_register_api` and implements
Home Assistant 2026.8+ `async_get_tools` so Home Assistant's built-in official MCP Server
(`mcp_server`) and Assist agents get the complete AI floor plan modeling workflow directly
inside Home Assistant — zero external Node.js process required.
"""

from __future__ import annotations

from dataclasses import dataclass
import json
from typing import Any

from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers import llm

from .const import DOMAIN, LLM_API_ID, LLM_API_NAME
from .matching import read_ha_context, suggest_bindings
from .preview import render_isometric_view_svg, render_top_view_svg
from .storage import HouseControlStore
from .validation import (
    FURNITURE_CATALOG_SUMMARY,
    apply_operations,
    repair_plan,
    summarize_plan,
    validate_plan,
)

try:  # Home Assistant 2026.9+
    import probatio as vol
except ImportError:  # pragma: no cover
    import voluptuous as vol  # type: ignore[no-redef]

_TOOL_RESULT = getattr(llm, "ToolResult", None)
_TOOL_ANNOTATIONS = getattr(llm, "ToolAnnotations", None)


def _annotations(**kwargs: bool) -> Any:
    return _TOOL_ANNOTATIONS(**kwargs) if _TOOL_ANNOTATIONS else None


def _result(data: dict[str, Any], error: bool = False) -> Any:
    return _TOOL_RESULT(data=data, error=error) if _TOOL_RESULT else data


READ_ONLY = _annotations(read_only=True, destructive=False, idempotent=True, open_world=False)
DRAFT_WRITE = _annotations(read_only=False, destructive=False, idempotent=False, open_world=False)
PUBLISH_WRITE = _annotations(read_only=False, destructive=True, idempotent=False, open_world=False)

API_PROMPT = (
    "You can model, edit, validate, preview, and publish 3D residential floor plans in House Control "
    "(schemaVersion 1.0, units='m', polygon rooms, auto-merged shared walls, openings, 34 furniture types). "
    "Always call house_control__get_guide first to read coordinate rules, furniture catalog, and this Home "
    "Assistant's real floors, areas, and entities. Write changes to drafts via house_control__create_plan, "
    "house_control__apply_operations (supports batch add/update/expand_room/clear_furniture/calibrate_scale), "
    "or house_control__save_draft. Validate with house_control__validate_plan (or repair_plan), visually "
    "cross-check with house_control__get_top_view and house_control__get_isometric_view, list uncertain items, "
    "and ONLY call house_control__publish_plan(confirm=true) after explicit user confirmation. "
    "Users can watch every edit live in Home Assistant's House Control sidebar Studio."
)


async def _is_admin(hass: HomeAssistant, llm_context: llm.LLMContext) -> bool:
    user_id = llm_context.context.user_id if llm_context.context else None
    if not user_id:
        return False
    user = await hass.auth.async_get_user(user_id)
    return bool(user and user.is_admin)


def _store(hass: HomeAssistant) -> HouseControlStore:
    return hass.data[DOMAIN]["store"]


class GetGuideTool(llm.Tool):
    name = "house_control__get_guide"
    title = "Get House Control modeling guide & HA context"
    annotations = READ_ONLY
    description = "Returns the House Control 3D floor plan schema rules, supported furniture catalog, existing plans, and this Home Assistant's real floors, areas, and entities."
    parameters = vol.Schema({})
    integration = DOMAIN

    async def async_call(self, hass: HomeAssistant, tool_input: llm.ToolInput, llm_context: llm.LLMContext) -> Any:
        return _result(
            {
                "schemaVersion": "1.0",
                "units": "m",
                "coordinates": "Right-handed Y-up: +X=East, +Z=South, +Y=Up, origin [0,0] North-West, rotation degrees (0 faces +Z South, 90=+X East, 180=-Z North, -90=-X West).",
                "sharedWallRule": "Adjacent rooms MUST share exact edge coordinates; walls are auto-merged with zero Z-fighting. Only add walls[] for freestanding partitions or overrides.",
                "supportedOperations": [
                    "add_floor", "add_room", "update_room", "expand_room",
                    "add_wall", "update_wall", "add_door", "add_window", "add_opening", "update_opening",
                    "add_furniture", "move_furniture", "rotate_furniture", "resize_furniture", "update_furniture", "clear_furniture",
                    "add_device_anchor", "set_floor_material", "set_theme", "calibrate_scale", "remove_object",
                ],
                "themes": ["natural", "architectural", "night"],
                "floorMaterials": ["light_oak", "oak", "walnut", "pale_ash", "tile", "terrazzo", "stone", "marble", "concrete", "carpet", "decking"],
                "furnitureCatalog": FURNITURE_CATALOG_SUMMARY,
                "plans": _store(hass).list_plans(),
                "homeAssistantContext": read_ha_context(hass),
                "workflow": [
                    "1. Call house_control__create_plan (or load an existing plan via house_control__get_plan_summary).",
                    "2. Use house_control__apply_operations to batch rooms, doors, windows, furniture, and light anchors.",
                    "3. Call house_control__validate_plan (and house_control__repair_plan if needed).",
                    "4. Call house_control__get_top_view and house_control__get_isometric_view to verify layout and proportions.",
                    "5. Report room areas and uncertain items; wait for user confirmation before house_control__publish_plan(confirm=true).",
                ],
            }
        )


class ListPlansTool(llm.Tool):
    name = "house_control__list_plans"
    title = "List House Control floor plans"
    annotations = READ_ONLY
    description = "List all published and draft floor plans stored in Home Assistant."
    parameters = vol.Schema({})
    integration = DOMAIN

    async def async_call(self, hass: HomeAssistant, tool_input: llm.ToolInput, llm_context: llm.LLMContext) -> Any:
        return _result({"plans": _store(hass).list_plans()})


class GetPlanTool(llm.Tool):
    name = "house_control__get_plan"
    title = "Get a House Control floor plan"
    annotations = READ_ONLY
    description = "Return a stored floor plan JSON (draft if present, otherwise published)."
    parameters = vol.Schema(
        {
            vol.Required("plan_id", description="Plan identifier"): str,
            vol.Optional("target", default="auto", description="auto | draft | published"): str,
        }
    )
    integration = DOMAIN

    async def async_call(self, hass: HomeAssistant, tool_input: llm.ToolInput, llm_context: llm.LLMContext) -> Any:
        found = _store(hass).get_plan(tool_input.tool_args["plan_id"], tool_input.tool_args.get("target", "auto"))
        if not found:
            return _result({"error": f"Plan '{tool_input.tool_args['plan_id']}' not found."}, error=True)
        return _result(found)


class GetPlanSummaryTool(llm.Tool):
    name = "house_control__get_plan_summary"
    title = "Get low-token floor plan summary"
    annotations = READ_ONLY
    description = "Return a compact, low-token summary of a floor plan (rooms, bounds, areas, furniture, anchors, uncertain items)."
    parameters = vol.Schema(
        {
            vol.Required("plan_id"): str,
            vol.Optional("target", default="auto"): str,
        }
    )
    integration = DOMAIN

    async def async_call(self, hass: HomeAssistant, tool_input: llm.ToolInput, llm_context: llm.LLMContext) -> Any:
        found = _store(hass).get_plan(tool_input.tool_args["plan_id"], tool_input.tool_args.get("target", "auto"))
        if not found:
            return _result({"error": f"Plan '{tool_input.tool_args['plan_id']}' not found."}, error=True)
        return _result({"source": found["source"], "summary": summarize_plan(found["plan"])})


class CreatePlanTool(llm.Tool):
    name = "house_control__create_plan"
    title = "Create a new floor plan draft"
    annotations = DRAFT_WRITE
    description = "Create a new blank floor plan draft (admin only). Follow up with house_control__apply_operations to add rooms, doors, windows, and furniture."
    parameters = vol.Schema(
        {
            vol.Required("plan_id", description="Unique slug id (e.g. my_home)"): str,
            vol.Required("name", description="Display name (e.g. 我的家)"): str,
            vol.Optional("height", default=2.8): float,
            vol.Optional("floor_name", default="一层"): str,
            vol.Optional("theme", default="natural"): str,
        }
    )
    integration = DOMAIN

    async def async_call(self, hass: HomeAssistant, tool_input: llm.ToolInput, llm_context: llm.LLMContext) -> Any:
        if not await _is_admin(hass, llm_context):
            return _result({"ok": False, "error": "Administrator privileges required."}, error=True)
        args = tool_input.tool_args
        try:
            created = await _store(hass).async_create_plan(
                args["plan_id"],
                args["name"],
                height=float(args.get("height", 2.8)),
                floor_name=str(args.get("floor_name", "一层")),
                theme=str(args.get("theme", "natural")),
            )
            return _result({"ok": True, "plan_id": args["plan_id"], "revision": created["revision"], "plan": created["plan"]})
        except ValueError as err:
            return _result({"ok": False, "error": str(err)}, error=True)


class ValidatePlanTool(llm.Tool):
    name = "house_control__validate_plan"
    title = "Validate a floor plan"
    annotations = READ_ONLY
    description = "Validate a stored plan_id or raw plan_json and return structured errors and repair suggestions."
    parameters = vol.Schema(
        {
            vol.Optional("plan_id", description="Stored plan id to validate"): str,
            vol.Optional("plan_json", description="Raw floor plan JSON string to validate"): str,
        }
    )
    integration = DOMAIN

    async def async_call(self, hass: HomeAssistant, tool_input: llm.ToolInput, llm_context: llm.LLMContext) -> Any:
        args = tool_input.tool_args
        if args.get("plan_json"):
            try:
                plan = json.loads(args["plan_json"])
            except json.JSONDecodeError as err:
                return _result({"valid": False, "error": f"Invalid JSON: {err}"})
        elif args.get("plan_id"):
            found = _store(hass).get_plan(args["plan_id"])
            if not found:
                return _result({"valid": False, "error": f"Plan '{args['plan_id']}' not found."}, error=True)
            plan = found["plan"]
        else:
            return _result({"valid": False, "error": "Provide either plan_id or plan_json."}, error=True)
        return _result(validate_plan(plan))


class RepairPlanTool(llm.Tool):
    name = "house_control__repair_plan"
    title = "Auto-repair common floor plan draft issues"
    annotations = DRAFT_WRITE
    description = "Safely auto-repair micro-gaps (<=3cm), polygon winding, duplicate IDs, and slightly out-of-bounds furniture on a draft (admin only)."
    parameters = vol.Schema(
        {
            vol.Required("plan_id"): str,
            vol.Optional("dry_run", default=False): bool,
        }
    )
    integration = DOMAIN

    async def async_call(self, hass: HomeAssistant, tool_input: llm.ToolInput, llm_context: llm.LLMContext) -> Any:
        if not await _is_admin(hass, llm_context):
            return _result({"ok": False, "error": "Administrator privileges required."}, error=True)
        args = tool_input.tool_args
        found = _store(hass).get_plan(args["plan_id"])
        if not found:
            return _result({"ok": False, "error": f"Plan '{args['plan_id']}' not found."}, error=True)
        out = repair_plan(found["plan"])
        if not args.get("dry_run", False) and out["repairCount"] > 0:
            saved = await _store(hass).async_save_draft(args["plan_id"], out["plan"], reason="llm_repair_plan")
            out["revision"] = saved["revision"]
        return _result({"ok": True, "repairCount": out["repairCount"], "repairs": out["repairs"], "validation": out["validation"]})


class SaveDraftTool(llm.Tool):
    name = "house_control__save_draft"
    title = "Save a floor plan draft"
    annotations = DRAFT_WRITE
    description = "Validate and save a full schemaVersion 1.0 floor plan JSON into the draft slot (admin only; pushes live update to HA Studio)."
    parameters = vol.Schema(
        {
            vol.Required("plan_id", description="Plan identifier"): str,
            vol.Required("plan_json", description="Full schemaVersion 1.0 floor plan JSON string"): str,
        }
    )
    integration = DOMAIN

    async def async_call(self, hass: HomeAssistant, tool_input: llm.ToolInput, llm_context: llm.LLMContext) -> Any:
        if not await _is_admin(hass, llm_context):
            return _result({"saved": False, "error": "Administrator privileges required to modify floor plans."}, error=True)
        try:
            plan = json.loads(tool_input.tool_args["plan_json"])
        except json.JSONDecodeError as err:
            return _result({"saved": False, "error": f"Invalid JSON: {err}"}, error=True)
        saved = await _store(hass).async_save_draft(tool_input.tool_args["plan_id"], plan, reason="llm_save_draft")
        val = validate_plan(saved["plan"])
        return _result({"saved": True, "revision": saved["revision"], "revisionId": saved["revisionId"], "validation": val})


class ApplyOperationsTool(llm.Tool):
    name = "house_control__apply_operations"
    title = "Apply batch modeling operations to a draft"
    annotations = DRAFT_WRITE
    description = "Atomically apply a JSON array of modeling operations (add_room, update_room, expand_room, add_wall, add_door, add_window, update_opening, add_furniture, move_furniture, rotate_furniture, resize_furniture, clear_furniture, add_device_anchor, set_floor_material, set_theme, calibrate_scale, remove_object) to a draft. Supports dry_run and expected_revision."
    parameters = vol.Schema(
        {
            vol.Required("plan_id", description="Plan identifier"): str,
            vol.Required("operations_json", description="JSON array of operation objects"): str,
            vol.Optional("dry_run", default=False): bool,
            vol.Optional("expected_revision"): int,
        }
    )
    integration = DOMAIN

    async def async_call(self, hass: HomeAssistant, tool_input: llm.ToolInput, llm_context: llm.LLMContext) -> Any:
        if not await _is_admin(hass, llm_context):
            return _result({"ok": False, "error": "Administrator privileges required."}, error=True)
        args = tool_input.tool_args
        found = _store(hass).get_plan(args["plan_id"])
        if not found:
            return _result({"ok": False, "error": f"Plan '{args['plan_id']}' not found."}, error=True)
        try:
            ops = json.loads(args["operations_json"])
            if not isinstance(ops, list):
                raise ValueError("operations_json must be a JSON array.")
        except Exception as err:
            return _result({"ok": False, "error": str(err)}, error=True)

        res = apply_operations(
            found["plan"],
            ops,
            dry_run=bool(args.get("dry_run", False)),
            expected_revision=args.get("expected_revision"),
        )
        if not res["ok"]:
            return _result(res, error=True)
        if not args.get("dry_run", False):
            saved = await _store(hass).async_save_draft(args["plan_id"], res["plan"], reason="llm_apply_operations")
            res["revision"] = saved["revision"]
            res["revisionId"] = saved["revisionId"]
        return _result(
            {
                "ok": True,
                "dryRun": res["dryRun"],
                "revision": res["revision"],
                "appliedCount": res["appliedCount"],
                "results": res["results"],
                "summary": summarize_plan(res["plan"]),
                "validation": res["validation"],
            }
        )


class GetTopViewTool(llm.Tool):
    name = "house_control__get_top_view"
    title = "Render 2D architectural top view SVG"
    annotations = READ_ONLY
    description = "Render a scale-accurate 2D architectural Top View SVG of the floor plan for visual verification against the original image."
    parameters = vol.Schema(
        {
            vol.Required("plan_id"): str,
            vol.Optional("floor_id"): str,
            vol.Optional("theme"): str,
        }
    )
    integration = DOMAIN

    async def async_call(self, hass: HomeAssistant, tool_input: llm.ToolInput, llm_context: llm.LLMContext) -> Any:
        args = tool_input.tool_args
        found = _store(hass).get_plan(args["plan_id"])
        if not found:
            return _result({"error": f"Plan '{args['plan_id']}' not found."}, error=True)
        svg = render_top_view_svg(found["plan"], args.get("floor_id"), args.get("theme"))
        return _result({"plan_id": args["plan_id"], "source": found["source"], "view": "top", "mimeType": "image/svg+xml", "svg": svg})


class GetIsometricViewTool(llm.Tool):
    name = "house_control__get_isometric_view"
    title = "Render 3D isometric preview SVG"
    annotations = READ_ONLY
    description = "Render an oblique 3D Isometric architectural preview SVG to check proportions, wall heights, and room layout."
    parameters = vol.Schema(
        {
            vol.Required("plan_id"): str,
            vol.Optional("floor_id"): str,
            vol.Optional("theme"): str,
        }
    )
    integration = DOMAIN

    async def async_call(self, hass: HomeAssistant, tool_input: llm.ToolInput, llm_context: llm.LLMContext) -> Any:
        args = tool_input.tool_args
        found = _store(hass).get_plan(args["plan_id"])
        if not found:
            return _result({"error": f"Plan '{args['plan_id']}' not found."}, error=True)
        svg = render_isometric_view_svg(found["plan"], args.get("floor_id"), args.get("theme"))
        return _result({"plan_id": args["plan_id"], "source": found["source"], "view": "isometric", "mimeType": "image/svg+xml", "svg": svg})


class UndoDraftTool(llm.Tool):
    name = "house_control__undo_draft"
    title = "Undo last draft edit"
    annotations = DRAFT_WRITE
    description = "Roll back the last edit on a floor plan draft (admin only)."
    parameters = vol.Schema({vol.Required("plan_id"): str})
    integration = DOMAIN

    async def async_call(self, hass: HomeAssistant, tool_input: llm.ToolInput, llm_context: llm.LLMContext) -> Any:
        if not await _is_admin(hass, llm_context):
            return _result({"ok": False, "error": "Administrator privileges required."}, error=True)
        try:
            res = await _store(hass).async_undo_draft(tool_input.tool_args["plan_id"])
            return _result({"ok": True, "remainingUndo": res["remainingUndo"], "summary": summarize_plan(res["plan"])})
        except ValueError as err:
            return _result({"ok": False, "error": str(err)}, error=True)


class DiscardDraftTool(llm.Tool):
    name = "house_control__discard_draft"
    title = "Discard active floor plan draft"
    annotations = DRAFT_WRITE
    description = "Discard the active draft for a plan without touching the published version (admin only)."
    parameters = vol.Schema({vol.Required("plan_id"): str})
    integration = DOMAIN

    async def async_call(self, hass: HomeAssistant, tool_input: llm.ToolInput, llm_context: llm.LLMContext) -> Any:
        if not await _is_admin(hass, llm_context):
            return _result({"ok": False, "error": "Administrator privileges required."}, error=True)
        return _result(await _store(hass).async_discard_draft(tool_input.tool_args["plan_id"]))


class PublishPlanTool(llm.Tool):
    name = "house_control__publish_plan"
    title = "Publish a confirmed floor plan draft"
    annotations = PUBLISH_WRITE
    description = "Publish a validated floor plan draft after explicit user confirmation (confirm=true, admin only)."
    parameters = vol.Schema(
        {
            vol.Required("plan_id", description="Plan identifier"): str,
            vol.Required("confirm", description="Must be true after user confirmation"): bool,
        }
    )
    integration = DOMAIN

    async def async_call(self, hass: HomeAssistant, tool_input: llm.ToolInput, llm_context: llm.LLMContext) -> Any:
        if not await _is_admin(hass, llm_context):
            return _result({"published": False, "error": "Administrator privileges required."}, error=True)
        res = await _store(hass).async_publish_plan(tool_input.tool_args["plan_id"], confirm=bool(tool_input.tool_args["confirm"]))
        return _result(res, error=not res.get("published"))


class ListRevisionsTool(llm.Tool):
    name = "house_control__list_revisions"
    title = "List floor plan revisions"
    annotations = READ_ONLY
    description = "List revision history snapshots for a floor plan."
    parameters = vol.Schema({vol.Required("plan_id"): str})
    integration = DOMAIN

    async def async_call(self, hass: HomeAssistant, tool_input: llm.ToolInput, llm_context: llm.LLMContext) -> Any:
        return _result({"plan_id": tool_input.tool_args["plan_id"], "revisions": _store(hass).list_revisions(tool_input.tool_args["plan_id"])})


class RestoreRevisionTool(llm.Tool):
    name = "house_control__restore_revision"
    title = "Restore a floor plan revision into draft"
    annotations = DRAFT_WRITE
    description = "Restore an earlier revision snapshot into the draft slot (admin only)."
    parameters = vol.Schema({vol.Required("plan_id"): str, vol.Required("revision_id"): str})
    integration = DOMAIN

    async def async_call(self, hass: HomeAssistant, tool_input: llm.ToolInput, llm_context: llm.LLMContext) -> Any:
        if not await _is_admin(hass, llm_context):
            return _result({"restored": False, "error": "Administrator privileges required."}, error=True)
        res = await _store(hass).async_restore_revision(tool_input.tool_args["plan_id"], tool_input.tool_args["revision_id"])
        return _result({"restored": True, "revision": res["revision"], "revisionId": res["revisionId"]})


class SuggestBindingsTool(llm.Tool):
    name = "house_control__suggest_bindings"
    title = "Suggest Home Assistant area and entity bindings"
    annotations = READ_ONLY
    description = "Match floor plan rooms and device anchors against Home Assistant floors, areas, and entities (suggestions only; never activates controls automatically)."
    parameters = vol.Schema({vol.Required("plan_id"): str})
    integration = DOMAIN

    async def async_call(self, hass: HomeAssistant, tool_input: llm.ToolInput, llm_context: llm.LLMContext) -> Any:
        found = _store(hass).get_plan(tool_input.tool_args["plan_id"])
        if not found:
            return _result({"error": f"Plan '{tool_input.tool_args['plan_id']}' not found."}, error=True)
        return _result(suggest_bindings(found["plan"], read_ha_context(hass)))


class GetBindingsTool(llm.Tool):
    name = "house_control__get_bindings"
    title = "Get confirmed Home Assistant entity bindings"
    annotations = READ_ONLY
    description = "Return the separately stored confirmed Home Assistant area and entity bindings for a plan."
    parameters = vol.Schema({vol.Required("plan_id"): str})
    integration = DOMAIN

    async def async_call(self, hass: HomeAssistant, tool_input: llm.ToolInput, llm_context: llm.LLMContext) -> Any:
        return _result(_store(hass).get_bindings(tool_input.tool_args["plan_id"]))


TOOLS: list[llm.Tool] = [
    GetGuideTool(),
    ListPlansTool(),
    GetPlanTool(),
    GetPlanSummaryTool(),
    CreatePlanTool(),
    ValidatePlanTool(),
    RepairPlanTool(),
    SaveDraftTool(),
    ApplyOperationsTool(),
    GetTopViewTool(),
    GetIsometricViewTool(),
    UndoDraftTool(),
    DiscardDraftTool(),
    PublishPlanTool(),
    ListRevisionsTool(),
    RestoreRevisionTool(),
    SuggestBindingsTool(),
    GetBindingsTool(),
]


@dataclass(kw_only=True)
class HouseControlLLMAPI(llm.API):
    """House Control official Home Assistant LLM API (also exposed by HA's built-in MCP Server)."""

    async def async_get_api_instance(self, llm_context: llm.LLMContext) -> llm.APIInstance:
        return llm.APIInstance(
            api=self,
            api_prompt=API_PROMPT,
            llm_context=llm_context,
            tools=TOOLS,
        )


LLM_API_HOME_ASSISTANT = getattr(llm, "LLM_API_HOME_ASSISTANT", "homeassistant")


@callback
def async_get_tools(hass: HomeAssistant, llm_context: llm.LLMContext, api_id: str) -> Any:
    """Home Assistant 2026.8+ Core LLM tools platform hook."""
    if api_id != LLM_API_HOME_ASSISTANT or DOMAIN not in hass.data:
        return None
    from homeassistant.components.llm import LLMTools

    return LLMTools(tools=TOOLS, prompt=API_PROMPT)


@callback
def async_register_llm_api(hass: HomeAssistant) -> Any:
    """Register the House Control LLM API with Home Assistant."""
    return llm.async_register_api(hass, HouseControlLLMAPI(hass=hass, id=LLM_API_ID, name=LLM_API_NAME))
