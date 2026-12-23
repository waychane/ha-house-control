# Architecture & Interface Documentation

## 1. System Overview

House Control's AI-driven 3D Floor Plan Modeling System is structured into decoupled layers so data modeling, Three.js rendering, Home Assistant integration, MCP tools, and UI can be tested and maintained independently while preserving 100% backward compatibility with the existing `<ha-house-control>` Lovelace card.

```
┌───────────────────────────┐      ┌──────────────────────────────────┐
│ Vision-capable AI Client  │      │ Home Assistant (Assist / Native  │
│ (Claude / Cursor / Codex) │      │  MCP Server Integration)         │
└─────────────┬─────────────┘      └────────────────┬─────────────────┘
              │ MCP (stdio / localhost HTTP)        │ Official HA LLM API
              ▼                                     ▼
┌───────────────────────────┐      ┌──────────────────────────────────┐
│ Standalone MCP Server     │◄────►│ custom_components/house_control  │
│ mcp/{server,tools,store,  │ opt. │  - storage.py (.storage plans,   │
│      preview,ha-client}   │ HA   │    drafts, revisions, bindings)  │
└─────────────┬─────────────┘ API  │  - ai_tools.py (llm.API)         │
              │                    │  - websocket.py / services.py    │
              │                    │  - matching.py (HA Registries)   │
              ▼                    └────────────────┬─────────────────┘
┌───────────────────────────────────────────────────┼─────────────────┐
│ Shared Core Engine (src/)                         │ WebSocket / YAML│
│  ├─ model/      Schema 1.0, geometry, shared-wall │                 │
│  │              derivation, validation, repair,   │                 │
│  │              transactional ops, migration      ▼                 │
│  ├─ importers/  Safe JSON & YAML (JSON_SCHEMA)  ┌───────────────────┤
│  ├─ renderer/   Three.js 3D architecture,       │ Frontend Bundles  │
│  │              34 parametric furniture types,  │ - ha-house-       │
│  │              3 themes, on-demand WebGL2      │   control.js      │
│  ├─ editor/     Lightweight correction & Studio │ - ha-house-       │
│  └─ ai/         Bilingual HA matcher & guides   │   control-studio  │
└─────────────────────────────────────────────────┴───────────────────┘
```

---

## 2. Single Source of Truth for Room Boundaries & Shared Walls

- Every `Room` defines its interior footprint as a simple 2D polygon `polygon: [[x, z], ...]` in meters (`X = East`, `Z = South`, `Y = Up`).
- `normalizeFloorPlan()` (`src/model/normalization.js`) groups all room boundary edges into canonical lines at **any angle** (cardinal or diagonal), splits overlapping intervals, and merges coincident adjacent edges into a single deduplicated shared wall (`rooms: [roomA, roomB]`, `kind: "interior"`).
- Unshared edges become `exterior` walls (or `railing` for balconies, `open` for `openSides`).
- Explicit `walls[]` entries either override a room-boundary wall (e.g., `load_bearing`, thicker wall, custom material) or create freestanding partitions (`kind: "partition"`).
- `openings[]` bind to their host wall segment via `from`/`to` projection or `wallId + offset + width`.

This guarantees zero duplicate wall meshes, zero Z-fighting, and full consistency whenever a room boundary is shifted (e.g., `expand_room`).

---

## 3. MCP Server Interface (`mcp/`)

### Transports & Security
- **stdio (default)**: `node mcp/server.js [--data-dir <path>]` — zero network sockets opened.
- **Streamable HTTP (opt-in)**: `HOUSE_CONTROL_MCP_TOKEN=<secret> node mcp/server.js --http --port 3141` — binds strictly to `127.0.0.1` by default and validates constant-time `Authorization: Bearer <token>` on every `/mcp` request.

### Tool Groups (42 Tools + 4 Resources)
1. **Plan Management**: `list_plans`, `get_plan`, `create_plan`, `create_draft`, `duplicate_plan`, `import_plan`, `export_plan`
2. **Granular Modeling**: `add_floor`, `add_room`, `update_room`, `add_wall`, `update_wall`, `add_door`, `add_window`, `add_furniture`, `move_furniture`, `resize_furniture`, `rotate_furniture`, `remove_object`
3. **AI Batch & Introspection**: `apply_operations`, `apply_plan_patch`, `validate_plan`, `repair_plan`, `get_plan_summary`, `get_furniture_catalog`, `get_schema`, `get_modeling_guide`
4. **Preview & Feedback**: `render_preview`, `get_top_view`, `get_isometric_view`, `get_validation_report`
5. **Draft & Revision Control**: `save_draft`, `publish_plan` (`confirm: true` required), `list_revisions`, `restore_revision`, `discard_draft`, `undo_draft`
6. **Home Assistant Registry & Matching**: `list_ha_floors`, `list_ha_areas`, `list_ha_entities`, `suggest_entity_bindings`, `get_entity_bindings`

### MCP Resources
- `house-control://schema` — JSON Schema Draft 2020-12
- `house-control://guide` — AI Modeling Guide
- `house-control://catalog` — Parametric furniture & material catalog
- `house-control://plans` — Stored plans summary

---

## 4. Home Assistant Custom Integration (`custom_components/house_control/`)

### All-in-One Frontend Registration (`__init__.py`)
On `async_setup_entry`, the integration serves `custom_components/house_control/frontend/` via `StaticPathConfig` and automatically registers:
- **`<ha-house-control>` & `<ha-house-control-editor>`** (`ha-house-control.js` via `frontend.add_extra_js_url`) — 3D Dashboard card with zero-YAML visual config editor and live `house_control_plan_updated` refresh.
- **`<house-control-panel>`** (`ha-house-control-panel.js` via `panel_custom.async_register_panel`, `require_admin=True`, `/house-control`) — Native Home Assistant sidebar 3D Studio with real-time WebSocket sync, draft/publish review, lightweight furniture & room correction, revision rollback, local-only image underlay, one-click HA Area/Entity binding, and one-click AI prompt copy.

### Official LLM API (`ai_tools.py` — 18 Tools)
Registers `HouseControlLLMAPI(id="house_control")` via `homeassistant.helpers.llm.async_register_api` and implements HA 2026.8+ `async_get_tools`. When users enable Home Assistant's built-in **MCP Server** integration (`mcp_server`) and select **House Control 3D Floor Plan**, external MCP clients automatically enumerate and call:
- **Discovery & Guides**: `house_control__get_guide`, `house_control__list_plans`, `house_control__get_plan`, `house_control__get_plan_summary`
- **Draft Modeling & Validation**: `house_control__create_plan` *(admin)*, `house_control__validate_plan`, `house_control__repair_plan` *(admin)*, `house_control__save_draft` *(admin)*, `house_control__apply_operations` *(admin, atomic with `expand_room`, `clear_furniture`, `calibrate_scale`, etc.)*
- **Visual SVG Feedback (`preview.py`, zero-dependency Python)**: `house_control__get_top_view`, `house_control__get_isometric_view`
- **Draft & Version Control**: `house_control__undo_draft` *(admin)*, `house_control__discard_draft` *(admin)*, `house_control__publish_plan` *(admin, requires `confirm: true`)*, `house_control__list_revisions`, `house_control__restore_revision` *(admin)*
- **Home Assistant Bindings**: `house_control__suggest_bindings`, `house_control__get_bindings`

### Authenticated WebSocket API & Live Event Bus (`websocket.py`, `storage.py`)
Every mutation in `HouseControlStore` fires `house_control_plan_updated` (`{ plan_id, action, timestamp }`) on `hass.bus` so both `<house-control-panel>` and `<ha-house-control>` cards auto-refresh in real time.
- `house_control/plans/list`
- `house_control/plans/get` (returns plan + separately stored bindings + validation)
- `house_control/plans/create` *(admin)*
- `house_control/plans/save_draft` *(admin)*
- `house_control/plans/discard_draft` *(admin)*
- `house_control/plans/undo_draft` *(admin)*
- `house_control/plans/repair` *(admin)*
- `house_control/plans/publish` *(admin, `confirm: true`)*
- `house_control/plans/revisions`
- `house_control/plans/restore` *(admin)*
- `house_control/ha_context`
- `house_control/bindings/suggest`
- `house_control/bindings/save` *(admin)*

---

## 5. Privacy & Security Guarantees

1. **Zero unsolicited cloud calls**: No commercial AI API keys required; floor plan images are never uploaded by House Control.
2. **Draft-first workflow**: All AI edits land in `drafts`; publishing requires `confirm: true` and 0 validation errors.
3. **Strict binding isolation**: `DeviceAnchor` inside floor plans is spatial metadata only. Embedded `link`, `tuya`, `stream`, and `bindings` fields are scrubbed on import. Real HA entity bindings live in separate storage and never auto-execute HA services.
4. **Input hardening**: 2 MiB size limit, nesting depth limit (24), object count caps (`maxRooms=200`, `maxFurniture=1000`, `maxPolygonVertices=128`), prototype-pollution key scrubbing, and `js-yaml` `JSON_SCHEMA` safe parsing.
