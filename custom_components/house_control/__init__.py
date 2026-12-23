"""House Control 3D Floor Plan integration for Home Assistant.

All-in-one integration providing:
1. Auto-registered `<ha-house-control>` 3D Dashboard card + visual config editor.
2. Admin sidebar panel (`House Control`) with live 3D Studio, draft/publish workflow,
   lightweight correction, local floor-plan image underlay, revision restore, and
   one-click HA Area/Entity binding confirmation.
3. Official Home Assistant LLM API (`house_control`) exposed to HA's built-in MCP Server
   and Assist agents with real-time WebSocket/event live updates.
"""

from __future__ import annotations

import hashlib
from pathlib import Path

from homeassistant.components import panel_custom
from homeassistant.components.frontend import add_extra_js_url
from homeassistant.components.http import StaticPathConfig
from homeassistant.config_entries import ConfigEntry
from homeassistant.core import HomeAssistant

from .ai_tools import async_get_tools, async_register_llm_api
from .const import (
    DOMAIN,
    FRONTEND_FILE,
    FRONTEND_URL,
    PANEL_FILE,
    PANEL_ICON,
    PANEL_TITLE,
    PANEL_URL_PATH,
)
from .services import async_register_services
from .storage import HouseControlStore
from .websocket import async_register_websocket

__all__ = ["async_get_tools", "async_setup_entry", "async_unload_entry"]

FRONTEND_DIR = Path(__file__).parent / "frontend"


def _bundle_version(bundle_path: Path) -> str:
    """Short content hash for browser cache busting on upgrades."""
    if not bundle_path.exists():
        return "0"
    return hashlib.sha256(bundle_path.read_bytes()).hexdigest()[:12]


async def async_setup_entry(hass: HomeAssistant, entry: ConfigEntry) -> bool:
    """Set up House Control from a config entry."""
    data = hass.data.setdefault(DOMAIN, {})
    store = HouseControlStore(hass)
    await store.async_load()
    data["store"] = store

    # Static paths, extra JS URLs, sidebar panel, and websocket commands are registered once per HA runtime.
    if not data.get("registered"):
        card_path = FRONTEND_DIR / FRONTEND_FILE
        panel_path = FRONTEND_DIR / PANEL_FILE
        if card_path.exists() or panel_path.exists():
            await hass.http.async_register_static_paths(
                [StaticPathConfig(FRONTEND_URL, str(FRONTEND_DIR), cache_headers=False)]
            )
        if card_path.exists():
            card_v = await hass.async_add_executor_job(_bundle_version, card_path)
            add_extra_js_url(hass, f"{FRONTEND_URL}/{FRONTEND_FILE}?v={card_v}")
        if panel_path.exists():
            panel_v = await hass.async_add_executor_job(_bundle_version, panel_path)
            await panel_custom.async_register_panel(
                hass,
                frontend_url_path=PANEL_URL_PATH,
                webcomponent_name="house-control-panel",
                sidebar_title=PANEL_TITLE,
                sidebar_icon=PANEL_ICON,
                module_url=f"{FRONTEND_URL}/{PANEL_FILE}?v={panel_v}",
                require_admin=True,
            )
        async_register_websocket(hass)
        await async_register_services(hass)
        data["registered"] = True

    data["unreg_llm"] = async_register_llm_api(hass)
    return True


async def async_unload_entry(hass: HomeAssistant, entry: ConfigEntry) -> bool:
    """Unload House Control config entry cleanly."""
    data = hass.data.get(DOMAIN)
    if data:
        unreg = data.pop("unreg_llm", None)
        if callable(unreg):
            unreg()
        data.pop("store", None)
    return True
