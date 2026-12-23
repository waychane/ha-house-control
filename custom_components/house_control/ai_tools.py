"""Official Home Assistant LLM API / AI Tools for House Control.

Registers an `llm.API` (`house_control`) via `llm.async_register_api` and implements
the Home Assistant 2026.8+ `async_get_tools` hook so both Home Assistant's native
Assist agents AND Home Assistant's built-in official MCP Server (`mcp_server`)
automatically enumerate and invoke House Control's modeling tools.

Security model:
- Read-only tools (guide, list, get, validate, suggest_bindings) are available to authenticated users.
- Mutating tools (save_draft, apply_operations, publish_plan, restore_revision) require an administrator.
- AI writes ALWAYS go to drafts; publishing requires explicit `confirm: true`.
- Imported plans NEVER auto-authorize HA service calls.

Pattern inspired by Homeslice (MIT License, headtr1ck/homeslice); see THIRD_PARTY_NOTICES.md.
"""

from __future__ import annotations

from dataclasses import dataclass
import json
from typing import Any

from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers import llm

from .const import DOMAIN, LLM_API_ID, LLM_API_NAME
from .matching import read_ha_context, suggest_bindings
from .storage import HouseControlStore
from .validation import apply_operations, validate_plan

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
    "You can model and edit the user's 3D residential floor plans in House Control "
    "(schemaVersion 1.0, meters, polygon rooms, auto-merged shared walls, openings, furniture). "
    "Call house_control__get_guide first to inspect the schema rules and this Home Assistant's "
    "floors, areas, and entities. Write changes to drafts via house_control__apply_operations or "
    "house_control__save_draft, validate with house_control__validate_plan, list uncertain items "
    "for the user, and only call house_control__publish_plan(confirm=true) after explicit confirmation."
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
    title = "Get House Control modeling guide"
    annotations = READ_ONLY
    description = "Returns the House Control 3D floor plan schema rules, current plans, and this Home Assistant's floors, areas, and entities."
    parameters = vol.Schema({})
    integration = DOMAIN

    async def async_call(self, hass: HomeAssistant, tool_input: llm.ToolInput, llm_context: llm.LLMContext) -> Any:
        return _result(
            {
                "schemaVersion": "1.0",
                "units": "m",
                "coordinates": "X=East, Z=South, Y=Up, origin [0,0] North-West, rotation degrees (0 faces +Z South)",
                "plans": _store(hass).list_plans(),
                "homeAssistantContext": read_ha_context(hass),
                "workflow": [
                    "1. Model rooms with polygon [[x,z], ...] in meters; adjacent rooms share exact edge coordinates.",
                    "2. Add openings (door/window/opening) and parametric furniture via house_control__apply_operations or house_control__save_draft.",
                    "3. Validate with house_control__validate_plan and fix all errors.",
                    "4. Present uncertain items and estimated dimensions to the user.",
                    "5. Only publish with house_control__publish_plan(confirm=true) after explicit confirmation.",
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
    description = "Return a stored floor plan (draft if present, otherwise published)."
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


class ValidatePlanTool(llm.Tool):
    name = "house_control__validate_plan"
    title = "Validate a floor plan"
    annotations = READ_ONLY
    description = "Validate a floor plan JSON string or stored plan_id and return structured errors and repair suggestions."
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


class SaveDraftTool(llm.Tool):
    name = "house_control__save_draft"
    title = "Save a floor plan draft"
    annotations = DRAFT_WRITE
    description = "Validate and save a floor plan JSON into the draft slot (admin only; does not publish live)."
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
    description = "Atomically apply a JSON list of modeling operations (add_room, update_room, add_door, add_window, add_furniture, move_furniture, rotate_furniture, resize_furniture, set_floor_material, remove_object) to a draft. Supports dry_run and expected_revision."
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
        return _result(res)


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
    description = "Match floor plan rooms and device anchors against Home Assistant floors, areas, and entities (suggestions only)."
    parameters = vol.Schema({vol.Required("plan_id"): str})
    integration = DOMAIN

    async def async_call(self, hass: HomeAssistant, tool_input: llm.ToolInput, llm_context: llm.LLMContext) -> Any:
        found = _store(hass).get_plan(tool_input.tool_args["plan_id"])
        if not found:
            return _result({"error": f"Plan '{tool_input.tool_args['plan_id']}' not found."}, error=True)
        return _result(suggest_bindings(found["plan"], read_ha_context(hass)))


TOOLS: list[llm.Tool] = [
    GetGuideTool(),
    ListPlansTool(),
    GetPlanTool(),
    ValidatePlanTool(),
    SaveDraftTool(),
    ApplyOperationsTool(),
    PublishPlanTool(),
    ListRevisionsTool(),
    RestoreRevisionTool(),
    SuggestBindingsTool(),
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
