"""Unit tests for custom_components/house_control (validation, storage, HA matching, and official LLM API)."""

from __future__ import annotations

import asyncio
from dataclasses import dataclass, field
import json
from pathlib import Path
import sys
import types
import unittest
from typing import Any

# Install lightweight mock homeassistant modules so tests run cleanly without full HA Core installed
def _install_ha_mocks() -> None:
    ha = types.ModuleType("homeassistant")
    core = types.ModuleType("homeassistant.core")
    helpers = types.ModuleType("homeassistant.helpers")
    storage = types.ModuleType("homeassistant.helpers.storage")
    llm_mod = types.ModuleType("homeassistant.helpers.llm")
    ar = types.ModuleType("homeassistant.helpers.area_registry")
    dr = types.ModuleType("homeassistant.helpers.device_registry")
    er = types.ModuleType("homeassistant.helpers.entity_registry")
    fr = types.ModuleType("homeassistant.helpers.floor_registry")
    components = types.ModuleType("homeassistant.components")
    ws_api = types.ModuleType("homeassistant.components.websocket_api")
    frontend_mod = types.ModuleType("homeassistant.components.frontend")
    panel_custom_mod = types.ModuleType("homeassistant.components.panel_custom")
    http_mod = types.ModuleType("homeassistant.components.http")
    config_entries = types.ModuleType("homeassistant.config_entries")
    vol_mod = types.ModuleType("voluptuous")

    extra_js_urls: list[str] = []
    frontend_mod.add_extra_js_url = lambda hass, url: extra_js_urls.append(url)
    frontend_mod._urls = extra_js_urls

    registered_panels: list[dict[str, Any]] = []

    async def async_register_panel(hass: Any, **kwargs: Any) -> None:
        registered_panels.append(kwargs)

    panel_custom_mod.async_register_panel = async_register_panel
    panel_custom_mod._panels = registered_panels

    @dataclass
    class StaticPathConfig:
        url_path: str
        path: str
        cache_headers: bool = True

    http_mod.StaticPathConfig = StaticPathConfig

    class _Schema:
        def __init__(self, schema: Any) -> None:
            self.schema = schema

    vol_mod.Schema = _Schema
    vol_mod.Required = lambda k, **kw: k
    vol_mod.Optional = lambda k, **kw: k
    vol_mod.In = lambda vals: vals
    vol_mod.Coerce = lambda t: t

    core.HomeAssistant = object
    core.ServiceCall = object
    core.ServiceResponse = dict
    core.SupportsResponse = types.SimpleNamespace(ONLY="only", OPTIONAL="optional")
    core.callback = lambda fn: fn

    class MockStore:
        def __init__(self, hass: Any, version: int, key: str) -> None:
            self.data = None

        async def async_load(self) -> Any:
            return self.data

        async def async_save(self, data: Any) -> None:
            self.data = json.loads(json.dumps(data))

    storage.Store = MockStore

    @dataclass
    class ToolAnnotations:
        read_only: bool = False
        destructive: bool = False
        idempotent: bool = False
        open_world: bool = False

    @dataclass
    class ToolResult:
        data: dict[str, Any]
        error: bool = False

    @dataclass
    class ToolInput:
        tool_name: str
        tool_args: dict[str, Any]

    @dataclass
    class LLMContext:
        platform: str = "mcp_server"
        context: Any = None

    class Tool:
        pass

    @dataclass(kw_only=True)
    class API:
        hass: Any
        id: str
        name: str

    @dataclass
    class APIInstance:
        api: Any
        api_prompt: str
        llm_context: Any
        tools: list[Any]

    registered_apis: dict[str, Any] = {}

    def async_register_api(hass: Any, api: Any):
        registered_apis[api.id] = api
        return lambda: registered_apis.pop(api.id, None)

    llm_mod.Tool = Tool
    llm_mod.API = API
    llm_mod.APIInstance = APIInstance
    llm_mod.ToolInput = ToolInput
    llm_mod.LLMContext = LLMContext
    llm_mod.ToolResult = ToolResult
    llm_mod.ToolAnnotations = ToolAnnotations
    llm_mod.async_register_api = async_register_api
    llm_mod._registered = registered_apis

    fr.async_get = lambda hass: hass._floors
    ar.async_get = lambda hass: hass._areas
    dr.async_get = lambda hass: hass._devices
    er.async_get = lambda hass: hass._entities

    ws_api.ActiveConnection = object
    ws_api.async_register_command = lambda hass, fn: None
    ws_api.websocket_command = lambda schema: (lambda fn: fn)
    ws_api.require_admin = lambda fn: fn
    ws_api.async_response = lambda fn: fn

    class ConfigFlow:
        def __init_subclass__(cls, **kwargs: Any) -> None:
            pass

    config_entries.ConfigEntry = object
    config_entries.ConfigFlow = ConfigFlow

    helpers.storage = storage
    helpers.llm = llm_mod
    helpers.area_registry = ar
    helpers.device_registry = dr
    helpers.entity_registry = er
    helpers.floor_registry = fr
    components.websocket_api = ws_api
    components.frontend = frontend_mod
    components.panel_custom = panel_custom_mod
    components.http = http_mod

    for name, mod in {
        "voluptuous": vol_mod,
        "homeassistant": ha,
        "homeassistant.core": core,
        "homeassistant.helpers": helpers,
        "homeassistant.helpers.storage": storage,
        "homeassistant.helpers.llm": llm_mod,
        "homeassistant.helpers.area_registry": ar,
        "homeassistant.helpers.device_registry": dr,
        "homeassistant.helpers.entity_registry": er,
        "homeassistant.helpers.floor_registry": fr,
        "homeassistant.components": components,
        "homeassistant.components.websocket_api": ws_api,
        "homeassistant.components.frontend": frontend_mod,
        "homeassistant.components.panel_custom": panel_custom_mod,
        "homeassistant.components.http": http_mod,
        "homeassistant.config_entries": config_entries,
    }.items():
        sys.modules[name] = mod


_install_ha_mocks()

REPO_ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(REPO_ROOT))

import custom_components.house_control as hc_integration  # noqa: E402
from custom_components.house_control import ai_tools, const, matching, preview, storage, validation  # noqa: E402
from homeassistant.components import frontend as mock_frontend  # noqa: E402
from homeassistant.components import panel_custom as mock_panel_custom  # noqa: E402
from homeassistant.helpers import llm as mock_llm  # noqa: E402


class MockHass:
    def __init__(self) -> None:
        self.data: dict[str, Any] = {}
        self.static_paths: list[Any] = []
        self.events: list[tuple[str, dict[str, Any]]] = []
        self.bus = types.SimpleNamespace(async_fire=self._fire_event)
        self.http = types.SimpleNamespace(async_register_static_paths=self._register_static_paths)
        self.services = types.SimpleNamespace(async_register=lambda *a, **kw: None)
        self.states = types.SimpleNamespace(get=lambda eid: types.SimpleNamespace(name="主卧吸顶灯") if eid == "light.master_main" else None)
        self.auth = types.SimpleNamespace(async_get_user=self._get_user)
        self._users = {
            "admin_1": types.SimpleNamespace(id="admin_1", is_admin=True),
            "guest_1": types.SimpleNamespace(id="guest_1", is_admin=False),
        }
        self._floors = types.SimpleNamespace(async_list_floors=lambda: [types.SimpleNamespace(floor_id="f1", name="一层", level=0)])
        self._areas = types.SimpleNamespace(
            async_list_areas=lambda: [
                types.SimpleNamespace(id="master_area", name="Master Bedroom", floor_id="f1", aliases=["主人房"]),
                types.SimpleNamespace(id="living_area", name="客厅", floor_id="f1", aliases=[]),
            ]
        )
        self._devices = types.SimpleNamespace(async_get=lambda did: None)
        self._entities = types.SimpleNamespace(
            entities={
                "light.master_main": types.SimpleNamespace(
                    entity_id="light.master_main",
                    domain="light",
                    area_id="master_area",
                    device_id=None,
                    disabled_by=None,
                    hidden_by=None,
                    name="主卧吸顶灯",
                    original_name="Master Light",
                )
            }
        )

    def _fire_event(self, event_type: str, event_data: dict[str, Any]) -> None:
        self.events.append((event_type, event_data))

    async def _register_static_paths(self, configs: list[Any]) -> None:
        self.static_paths.extend(configs)

    async def async_add_executor_job(self, func: Any, *args: Any) -> Any:
        return func(*args)

    async def _get_user(self, uid: str) -> Any:
        return self._users.get(uid)


class TestHouseControlHAIntegration(unittest.TestCase):
    def test_benchmark_plans_validate_in_python(self) -> None:
        for fname in ("apt_50m2.json", "apt_100m2.json", "apt_160m2.json"):
            plan = json.loads((REPO_ROOT / "examples" / "plans" / fname).read_text(encoding="utf-8"))
            res = validation.validate_plan(plan)
            self.assertTrue(res["valid"], f"{fname} failed validation: {res['errors']}")
            top_svg = preview.render_top_view_svg(plan)
            iso_svg = preview.render_isometric_view_svg(plan)
            self.assertIn("<svg", top_svg)
            self.assertIn("</svg>", top_svg)
            self.assertIn("<svg", iso_svg)
            self.assertIn("</svg>", iso_svg)

    def test_llm_api_registration_and_security_flow(self) -> None:
        async def run() -> None:
            hass = MockHass()
            store = storage.HouseControlStore(hass)
            await store.async_load()
            unreg = ai_tools.async_register_llm_api(hass)
            hass.data[const.DOMAIN] = {"store": store, "unreg_llm": unreg}

            # Verify API is registered for HA Assist & HA MCP Server with all 18 tools
            self.assertIn(const.LLM_API_ID, mock_llm._registered)
            api = mock_llm._registered[const.LLM_API_ID]
            admin_ctx = mock_llm.LLMContext(context=types.SimpleNamespace(user_id="admin_1"))
            guest_ctx = mock_llm.LLMContext(context=types.SimpleNamespace(user_id="guest_1"))
            inst = await api.async_get_api_instance(admin_ctx)
            tool_map = {t.name: t for t in inst.tools}
            expected_tools = [
                "house_control__get_guide",
                "house_control__list_plans",
                "house_control__get_plan",
                "house_control__get_plan_summary",
                "house_control__create_plan",
                "house_control__validate_plan",
                "house_control__repair_plan",
                "house_control__save_draft",
                "house_control__apply_operations",
                "house_control__get_top_view",
                "house_control__get_isometric_view",
                "house_control__undo_draft",
                "house_control__discard_draft",
                "house_control__publish_plan",
                "house_control__list_revisions",
                "house_control__restore_revision",
                "house_control__suggest_bindings",
                "house_control__get_bindings",
            ]
            for name in expected_tools:
                self.assertIn(name, tool_map, f"Missing LLM tool: {name}")

            sample_plan = json.loads((REPO_ROOT / "examples" / "plans" / "apt_50m2.json").read_text(encoding="utf-8"))

            # Non-admin MUST be refused on write
            refused = await tool_map["house_control__save_draft"].async_call(
                hass,
                mock_llm.ToolInput("house_control__save_draft", {"plan_id": "my_apt", "plan_json": json.dumps(sample_plan)}),
                guest_ctx,
            )
            self.assertTrue(refused.error)

            # Admin creates a fresh plan via LLM tool
            created = await tool_map["house_control__create_plan"].async_call(
                hass,
                mock_llm.ToolInput("house_control__create_plan", {"plan_id": "new_home", "name": "我的新家"}),
                admin_ctx,
            )
            self.assertFalse(created.error)
            self.assertTrue(created.data["ok"])
            self.assertEqual(created.data["plan_id"], "new_home")

            # Admin saves draft cleanly and triggers live bus event
            saved = await tool_map["house_control__save_draft"].async_call(
                hass,
                mock_llm.ToolInput("house_control__save_draft", {"plan_id": "my_apt", "plan_json": json.dumps(sample_plan)}),
                admin_ctx,
            )
            self.assertFalse(saved.error)
            self.assertTrue(saved.data["saved"])
            self.assertTrue(any(et == const.EVENT_PLAN_UPDATED and ed.get("plan_id") == "my_apt" for et, ed in hass.events))

            # Atomic natural-language ops: rotate furniture, expand room right by 0.3m, calibrate scale
            ops_res = await tool_map["house_control__apply_operations"].async_call(
                hass,
                mock_llm.ToolInput(
                    "house_control__apply_operations",
                    {
                        "plan_id": "my_apt",
                        "operations_json": json.dumps([
                            {"op": "rotate_furniture", "furnitureId": "living_sofa", "delta": 90},
                            {"op": "expand_room", "roomId": "master_bedroom", "direction": "east", "delta": 0.3},
                            {"op": "set_theme", "theme": "architectural"},
                        ]),
                    },
                ),
                admin_ctx,
            )
            self.assertFalse(ops_res.error)
            self.assertTrue(ops_res.data["ok"])

            # Low-token summary & SVG visual feedback work directly in Python
            summary = await tool_map["house_control__get_plan_summary"].async_call(
                hass,
                mock_llm.ToolInput("house_control__get_plan_summary", {"plan_id": "my_apt"}),
                admin_ctx,
            )
            self.assertFalse(summary.error)
            self.assertEqual(summary.data["summary"]["theme"], "architectural")

            top_res = await tool_map["house_control__get_top_view"].async_call(
                hass,
                mock_llm.ToolInput("house_control__get_top_view", {"plan_id": "my_apt"}),
                admin_ctx,
            )
            self.assertFalse(top_res.error)
            self.assertIn("<svg", top_res.data["svg"])

            iso_res = await tool_map["house_control__get_isometric_view"].async_call(
                hass,
                mock_llm.ToolInput("house_control__get_isometric_view", {"plan_id": "my_apt"}),
                admin_ctx,
            )
            self.assertFalse(iso_res.error)
            self.assertIn("<svg", iso_res.data["svg"])

            # Undo restores previous draft cleanly
            undo_res = await tool_map["house_control__undo_draft"].async_call(
                hass,
                mock_llm.ToolInput("house_control__undo_draft", {"plan_id": "my_apt"}),
                admin_ctx,
            )
            self.assertFalse(undo_res.error)
            self.assertTrue(undo_res.data["ok"])

            # Repair plan works on a valid/dirty draft
            repair_res = await tool_map["house_control__repair_plan"].async_call(
                hass,
                mock_llm.ToolInput("house_control__repair_plan", {"plan_id": "my_apt"}),
                admin_ctx,
            )
            self.assertFalse(repair_res.error)
            self.assertTrue(repair_res.data["validation"]["valid"])

            # Publish requires confirm=True
            no_confirm = await tool_map["house_control__publish_plan"].async_call(
                hass,
                mock_llm.ToolInput("house_control__publish_plan", {"plan_id": "my_apt", "confirm": False}),
                admin_ctx,
            )
            self.assertTrue(no_confirm.error)

            published = await tool_map["house_control__publish_plan"].async_call(
                hass,
                mock_llm.ToolInput("house_control__publish_plan", {"plan_id": "my_apt", "confirm": True}),
                admin_ctx,
            )
            self.assertFalse(published.error)
            self.assertTrue(published.data["published"])
            self.assertTrue(any(et == const.EVENT_PLAN_UPDATED and ed.get("action") == "published" for et, ed in hass.events))

            # Bilingual HA registry matching works
            match_res = await tool_map["house_control__suggest_bindings"].async_call(
                hass,
                mock_llm.ToolInput("house_control__suggest_bindings", {"plan_id": "my_apt"}),
                admin_ctx,
            )
            self.assertFalse(match_res.error)
            master_match = next(r for r in match_res.data["roomMatches"] if r["roomId"] == "master_bedroom")
            self.assertEqual(master_match["suggestedHaAreaId"], "master_area")

            unreg()
            self.assertNotIn(const.LLM_API_ID, mock_llm._registered)

        asyncio.run(run())

    def test_setup_entry_registers_frontend_card_and_sidebar_panel_once(self) -> None:
        async def run() -> None:
            mock_frontend._urls.clear()
            mock_panel_custom._panels.clear()
            hass = MockHass()
            entry = object()

            ok = await hc_integration.async_setup_entry(hass, entry)
            self.assertTrue(ok)
            self.assertEqual(len(hass.static_paths), 1)
            self.assertEqual(hass.static_paths[0].url_path, const.FRONTEND_URL)
            self.assertEqual(len(mock_frontend._urls), 1)
            self.assertTrue(mock_frontend._urls[0].startswith(f"{const.FRONTEND_URL}/{const.FRONTEND_FILE}?v="))
            self.assertEqual(len(mock_panel_custom._panels), 1)
            self.assertEqual(mock_panel_custom._panels[0]["webcomponent_name"], "house-control-panel")
            self.assertEqual(mock_panel_custom._panels[0]["frontend_url_path"], const.PANEL_URL_PATH)
            self.assertTrue(mock_panel_custom._panels[0]["require_admin"])
            self.assertIn(const.LLM_API_ID, mock_llm._registered)

            # Unload & reload should not double-register static paths, extra JS URLs, or sidebar panel
            await hc_integration.async_unload_entry(hass, entry)
            self.assertNotIn(const.LLM_API_ID, mock_llm._registered)
            await hc_integration.async_setup_entry(hass, entry)
            self.assertEqual(len(hass.static_paths), 1)
            self.assertEqual(len(mock_frontend._urls), 1)
            self.assertEqual(len(mock_panel_custom._panels), 1)
            self.assertIn(const.LLM_API_ID, mock_llm._registered)

            await hc_integration.async_unload_entry(hass, entry)

        asyncio.run(run())


if __name__ == "__main__":
    unittest.main()
