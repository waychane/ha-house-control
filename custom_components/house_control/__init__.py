"""House Control 3D Floor Plan integration for Home Assistant."""

from __future__ import annotations

from homeassistant.config_entries import ConfigEntry
from homeassistant.core import HomeAssistant

from .ai_tools import async_get_tools, async_register_llm_api
from .const import DOMAIN
from .services import async_register_services
from .storage import HouseControlStore
from .websocket import async_register_websocket

__all__ = ["async_get_tools", "async_setup_entry", "async_unload_entry"]


async def async_setup_entry(hass: HomeAssistant, entry: ConfigEntry) -> bool:
    """Set up House Control from a config entry."""
    store = HouseControlStore(hass)
    await store.async_load()
    unreg_llm = async_register_llm_api(hass)
    hass.data[DOMAIN] = {
        "store": store,
        "unreg_llm": unreg_llm,
    }
    async_register_websocket(hass)
    await async_register_services(hass)
    return True


async def async_unload_entry(hass: HomeAssistant, entry: ConfigEntry) -> bool:
    """Unload House Control config entry cleanly."""
    data = hass.data.pop(DOMAIN, None)
    if data and callable(data.get("unreg_llm")):
        data["unreg_llm"]()
    return True
