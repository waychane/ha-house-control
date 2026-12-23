"""Authenticated Home Assistant WebSocket API for House Control cards and sidebar Studio."""

from __future__ import annotations

from typing import Any

import voluptuous as vol

from homeassistant.components import websocket_api
from homeassistant.core import HomeAssistant, callback

from .const import DOMAIN
from .matching import read_ha_context, suggest_bindings
from .storage import HouseControlStore
from .validation import repair_plan, validate_plan


def _store(hass: HomeAssistant) -> HouseControlStore:
    return hass.data[DOMAIN]["store"]


@callback
def async_register_websocket(hass: HomeAssistant) -> None:
    websocket_api.async_register_command(hass, ws_list_plans)
    websocket_api.async_register_command(hass, ws_get_plan)
    websocket_api.async_register_command(hass, ws_create_plan)
    websocket_api.async_register_command(hass, ws_save_draft)
    websocket_api.async_register_command(hass, ws_discard_draft)
    websocket_api.async_register_command(hass, ws_undo_draft)
    websocket_api.async_register_command(hass, ws_repair_draft)
    websocket_api.async_register_command(hass, ws_publish_plan)
    websocket_api.async_register_command(hass, ws_list_revisions)
    websocket_api.async_register_command(hass, ws_restore_revision)
    websocket_api.async_register_command(hass, ws_ha_context)
    websocket_api.async_register_command(hass, ws_suggest_bindings)
    websocket_api.async_register_command(hass, ws_save_bindings)


@websocket_api.websocket_command({vol.Required("type"): "house_control/plans/list"})
@callback
def ws_list_plans(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
    connection.send_result(msg["id"], {"plans": _store(hass).list_plans()})


@websocket_api.websocket_command(
    {
        vol.Required("type"): "house_control/plans/get",
        vol.Required("plan_id"): str,
        vol.Optional("target", default="auto"): vol.In(["auto", "draft", "published"]),
    }
)
@callback
def ws_get_plan(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
    store = _store(hass)
    found = store.get_plan(msg["plan_id"], msg["target"])
    if not found:
        connection.send_error(msg["id"], "not_found", f"Plan '{msg['plan_id']}' not found")
        return
    bindings = store.get_bindings(msg["plan_id"])
    connection.send_result(
        msg["id"],
        {
            **found,
            "bindings": bindings.get("entityBindings", {}),
            "areaBindings": bindings.get("areaBindings", {}),
            "validation": validate_plan(found["plan"]),
        },
    )


@websocket_api.websocket_command(
    {
        vol.Required("type"): "house_control/plans/create",
        vol.Required("plan_id"): str,
        vol.Required("name"): str,
        vol.Optional("height", default=2.8): vol.Coerce(float),
        vol.Optional("theme", default="natural"): str,
    }
)
@websocket_api.require_admin
@websocket_api.async_response
async def ws_create_plan(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
    try:
        res = await _store(hass).async_create_plan(
            msg["plan_id"], msg["name"], height=msg["height"], theme=msg["theme"]
        )
        connection.send_result(msg["id"], res)
    except ValueError as err:
        connection.send_error(msg["id"], "create_failed", str(err))


@websocket_api.websocket_command(
    {
        vol.Required("type"): "house_control/plans/save_draft",
        vol.Required("plan_id"): str,
        vol.Required("plan"): dict,
    }
)
@websocket_api.require_admin
@websocket_api.async_response
async def ws_save_draft(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
    saved = await _store(hass).async_save_draft(msg["plan_id"], msg["plan"], reason="ws_save_draft")
    connection.send_result(msg["id"], {**saved, "validation": validate_plan(saved["plan"])})


@websocket_api.websocket_command(
    {vol.Required("type"): "house_control/plans/discard_draft", vol.Required("plan_id"): str}
)
@websocket_api.require_admin
@websocket_api.async_response
async def ws_discard_draft(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
    connection.send_result(msg["id"], await _store(hass).async_discard_draft(msg["plan_id"]))


@websocket_api.websocket_command(
    {vol.Required("type"): "house_control/plans/undo_draft", vol.Required("plan_id"): str}
)
@websocket_api.require_admin
@websocket_api.async_response
async def ws_undo_draft(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
    try:
        connection.send_result(msg["id"], await _store(hass).async_undo_draft(msg["plan_id"]))
    except ValueError as err:
        connection.send_error(msg["id"], "undo_failed", str(err))


@websocket_api.websocket_command(
    {vol.Required("type"): "house_control/plans/repair", vol.Required("plan_id"): str}
)
@websocket_api.require_admin
@websocket_api.async_response
async def ws_repair_draft(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
    found = _store(hass).get_plan(msg["plan_id"])
    if not found:
        connection.send_error(msg["id"], "not_found", f"Plan '{msg['plan_id']}' not found")
        return
    out = repair_plan(found["plan"])
    if out["repairCount"] > 0:
        saved = await _store(hass).async_save_draft(msg["plan_id"], out["plan"], reason="ws_repair")
        out["revision"] = saved["revision"]
    connection.send_result(msg["id"], out)


@websocket_api.websocket_command(
    {
        vol.Required("type"): "house_control/plans/publish",
        vol.Required("plan_id"): str,
        vol.Required("confirm"): bool,
    }
)
@websocket_api.require_admin
@websocket_api.async_response
async def ws_publish_plan(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
    res = await _store(hass).async_publish_plan(msg["plan_id"], confirm=msg["confirm"])
    if not res.get("published"):
        connection.send_error(msg["id"], res.get("error", {}).get("code", "publish_failed"), res.get("error", {}).get("message", "Publish failed"))
        return
    connection.send_result(msg["id"], res)


@websocket_api.websocket_command(
    {vol.Required("type"): "house_control/plans/revisions", vol.Required("plan_id"): str}
)
@callback
def ws_list_revisions(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
    connection.send_result(msg["id"], {"revisions": _store(hass).list_revisions(msg["plan_id"])})


@websocket_api.websocket_command(
    {
        vol.Required("type"): "house_control/plans/restore",
        vol.Required("plan_id"): str,
        vol.Required("revision_id"): str,
    }
)
@websocket_api.require_admin
@websocket_api.async_response
async def ws_restore_revision(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
    res = await _store(hass).async_restore_revision(msg["plan_id"], msg["revision_id"])
    connection.send_result(msg["id"], res)


@websocket_api.websocket_command({vol.Required("type"): "house_control/ha_context"})
@callback
def ws_ha_context(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
    connection.send_result(msg["id"], read_ha_context(hass))


@websocket_api.websocket_command(
    {vol.Required("type"): "house_control/bindings/suggest", vol.Required("plan_id"): str}
)
@callback
def ws_suggest_bindings(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
    found = _store(hass).get_plan(msg["plan_id"])
    if not found:
        connection.send_error(msg["id"], "not_found", f"Plan '{msg['plan_id']}' not found")
        return
    connection.send_result(msg["id"], suggest_bindings(found["plan"], read_ha_context(hass)))


@websocket_api.websocket_command(
    {
        vol.Required("type"): "house_control/bindings/save",
        vol.Required("plan_id"): str,
        vol.Optional("area_bindings", default={}): dict,
        vol.Optional("entity_bindings", default={}): dict,
    }
)
@websocket_api.require_admin
@websocket_api.async_response
async def ws_save_bindings(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
    res = await _store(hass).async_save_bindings(msg["plan_id"], msg["area_bindings"], msg["entity_bindings"])
    connection.send_result(msg["id"], res)
