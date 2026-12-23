"""House Control 3D Floor Plan integration for Home Assistant.

Automatically serves and registers the bundled `<ha-house-control>` 3D card via
Home Assistant's frontend extra JS mechanism so users only need a single HACS /
Marketplace Integration installation to get both the Lovelace card and the
backend storage, WebSocket API, and official HA LLM / MCP tools.
"""

from __future__ import annotations

import hashlib
from pathlib import Path

from homeassistant.components.frontend import add_extra_js_url
from homeassistant.components.http import StaticPathConfig
from homeassistant.config_entries import ConfigEntry
from homeassistant.core import HomeAssistant

from .ai_tools import async_get_tools, async_register_llm_api
from .const import DOMAIN, FRONTEND_FILE, FRONTEND_URL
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

    # Static paths, extra JS URLs, and websocket commands are registered once per HA runtime.
    if not data.get("registered"):
        bundle_path = FRONTEND_DIR / FRONTEND_FILE
        if bundle_path.exists():
            version = await hass.async_add_executor_job(_bundle_version, bundle_path)
            await hass.http.async_register_static_paths(
                [StaticPathConfig(FRONTEND_URL, str(FRONTEND_DIR), cache_headers=False)]
            )
            add_extra_js_url(hass, f"{FRONTEND_URL}/{FRONTEND_FILE}?v={version}")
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
