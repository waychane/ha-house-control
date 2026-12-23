# AI-MODELING.md — Technical Reference for AI Agents

This document is designed for AI agents (Claude, Gemini, Codex, Cursor, Home Assistant Assist, and future coding agents) that generate, edit, validate, or extend **House Control** 3D residential floor plans.

---

## 1. Architecture at a Glance

| Module | Location | Responsibility |
| --- | --- | --- |
| Schema & Constants | `src/model/schema/floorplan.schema.json`, `src/model/constants.js` | JSON Schema Draft 2020-12, security limits, furniture catalog (34 types), materials, themes |
| Geometry & Normalization | `src/model/geometry.js`, `src/model/normalization.js` | Polygon math, arbitrary-angle shared wall derivation, opening-to-wall binding |
| Validation & Auto-Repair | `src/model/validation.js`, `src/model/repair.js`, `src/model/schema-validator.js` | Structural, geometric, duplicate-ID, overlap, opening, and furniture bounds checks + deterministic repair |
| Transactional Ops | `src/model/operations.js`, `src/model/migration.js` | Atomic batch operations (`applyOperations`), incremental patches (`applyPlanPatch`), legacy v1 migration, token-efficient summary |
| Safe Importers | `src/importers/json.js`, `src/importers/yaml.js` | Size-capped JSON/YAML import/export (`JSON_SCHEMA`), prototype-pollution & embedded-link stripping |
| Three.js 3D Renderer | `src/renderer/{materials,architecture,furniture,lighting,scene}.js` | True 3D geometry, polygon floors, angled walls, real openings, bay windows, cutaway walls, 3 themes, on-demand rendering |
| Correction & Studio UI | `src/editor/{correction,studio}.js`, `studio.html`, `src/card.js` | Lightweight correction UI, offline 3D Studio, backward-compatible `<ha-house-control>` HA card |
| HA Matching | `src/ai/ha-matching.js` | Bilingual CN/EN room-to-HA-Area & entity suggestion engine |
| Standalone MCP Server | `mcp/{server,tools,store,preview,ha-client}.js` | Standard MCP server (stdio + authenticated localhost HTTP), 42 tools, 4 resources, SVG top/isometric previews |
| HA Custom Integration | `custom_components/house_control/` | HA `.storage` persistence, WebSocket API, services, official HA `llm.API` (`ai_tools.py`) exposed to HA's built-in MCP Server |

---

## 2. Coordinate System & Units

- **Units**: Strictly meters (`"units": "m"`).
- **Axes**: Right-handed Y-up:
  - `+X` = East (right in 2D top view)
  - `+Z` = South (down in 2D top view)
  - `+Y` = Up (height above floor)
- **Origin**: `[0, 0]` is the North-West corner of the building envelope.
- **Rotation**: Degrees around `+Y`:
  - `0°` → front faces `+Z` (South)
  - `90°` → front faces `+X` (East)
  - `180°` → front faces `-Z` (North)
  - `-90°` / `270°` → front faces `-X` (West)

---

## 3. Single Source of Truth for Rooms & Shared Walls

To prevent geometry drift between rooms and walls:

1. **Room `polygon` is authoritative** for enclosing walls. Every room specifies a simple, non-self-intersecting 2D polygon `[[x, z], ...]`.
2. **Adjacent rooms share exact boundary coordinates**. `normalizeFloorPlan()` groups collinear edges at *any* angle (orthogonal or diagonal) and merges overlapping room edges into a single deduplicated `interior` wall segment (`rooms: [roomA, roomB]`), eliminating duplicate meshes and Z-fighting.
3. **Explicit `walls[]`** are only needed for:
   - Freestanding partitions (`kind: "partition"`) or balcony railings (`kind: "railing"`).
   - Overrides on a room-derived wall (e.g., thicker `load_bearing` wall or custom `material`).
4. **Openings (`openings[]`)** bind to a host wall via `from: [x1, z1], to: [x2, z2]` (snapped automatically during normalization) OR `wallId + offset + width`.
5. **Open-plan rooms** (e.g., open kitchens): list edge indices in `room.openSides` (0-based edge index `i` between `polygon[i]` and `polygon[(i+1)%n]`), OR add an opening with `kind: "opening", subtype: "open_passage"`.

---

## 4. Minimal Valid `schemaVersion: "1.0"` Example

```json
{
  "schemaVersion": "1.0",
  "id": "my_home",
  "name": "My Apartment",
  "units": "m",
  "theme": "natural",
  "floors": [
    {
      "id": "floor_1",
      "name": "一层",
      "height": 2.8,
      "rooms": [
        { "id": "living_room", "name": "客厅", "type": "living_room", "polygon": [[0,0],[5.2,0],[5.2,4.1],[0,4.1]], "floorMaterial": "light_oak" },
        { "id": "master_bedroom", "name": "主卧", "type": "master_bedroom", "polygon": [[5.2,0],[8.8,0],[8.8,4.1],[5.2,4.1]], "floorMaterial": "light_oak" }
      ],
      "walls": [],
      "openings": [
        { "id": "door_1", "kind": "door", "subtype": "single", "from": [5.2, 1.5], "to": [5.2, 2.4], "height": 2.1 },
        { "id": "win_1", "kind": "window", "subtype": "floor_to_ceiling", "from": [1.0, 0], "to": [4.2, 0], "sillHeight": 0.15, "height": 2.35 }
      ],
      "furniture": [
        { "id": "sofa_1", "type": "sofa", "roomId": "living_room", "position": [2.6, 3.2], "rotation": 180 },
        { "id": "bed_1", "type": "double_bed", "roomId": "master_bedroom", "position": [7.0, 1.4], "rotation": 0 }
      ],
      "deviceAnchors": [
        { "id": "living.ceiling", "name": "客厅主灯", "kind": "light", "subtype": "pendant", "roomId": "living_room", "position": [2.6, 2.05] }
      ]
    }
  ]
}
```

---

## 5. MCP Tool Workflow & Transactional Rules

1. **Always start with read-only context**: call `get_modeling_guide` and `get_furniture_catalog` (or read resources `house-control://guide`, `house-control://schema`, `house-control://catalog`).
2. **Batch mutations with `apply_operations`**: submit all rooms, openings, and furniture in one atomic transaction (`strictValidation: false` during initial drafting, or `dryRun: true` to test changes safely). If any operation fails, the transaction rolls back completely.
3. **Pass `expectedRevision`** on concurrent edits to avoid silent overwrites.
4. **Validate & Visually Inspect**:
   - Call `validate_plan` / `get_validation_report`.
   - Call `repair_plan` to snap <=3cm micro-gaps or fix winding automatically.
   - Call `get_top_view` to compare against the user's floor plan image.
   - Call `get_isometric_view` to inspect 3D proportions.
5. **Drafts & Confirmation**:
   - All modeling tools write to the **draft** slot and save revision + undo snapshots (`undo_draft`, `list_revisions`, `restore_revision`, `discard_draft`).
   - `publish_plan` refuses to publish unless `confirm: true` AND validation has 0 errors.
6. **Home Assistant Device Security Boundary**:
   - `DeviceAnchor` inside a floor plan is purely spatial/descriptive.
   - Active Home Assistant entity bindings are stored separately (`bindings/` in MCP store or `bindings` in HA `.storage`).
   - Use `suggest_entity_bindings` to propose bilingual CN/EN room & entity matches; never activate live device control without explicit user confirmation.

---

## 6. Supported Natural Language Operations (`apply_operations`)

| Operation (`op`) | Purpose |
| --- | --- |
| `add_floor` | Add a new story (`id`, `name`, `height`, `levelIndex`) |
| `add_room` / `update_room` | Add or edit room (`polygon` or `rect`, `name`, `type`, `floorMaterial`, `wallMaterial`, `openSides`, `haAreaId`) |
| `expand_room` | Shift one room boundary (`direction`: `east\|west\|north\|south`, `delta` meters) and automatically adjust adjacent shared walls & openings |
| `add_wall` / `update_wall` | Add freestanding partition/railing or override a derived wall |
| `add_door` / `add_window` / `add_opening` / `update_opening` | Create or modify doors, windows, bay windows, sliding balcony doors, or open passages |
| `add_furniture` / `move_furniture` / `resize_furniture` / `rotate_furniture` / `update_furniture` | Place or adjust parametric furniture without touching other rooms |
| `clear_furniture` | Clear furniture by `roomId`, `types`, or `decorativeOnly: true` |
| `set_floor_material` | Update floor material for one room, room types, or all rooms |
| `set_theme` | Switch between `natural`, `architectural`, and `night` |
| `calibrate_scale` | Uniformly rescale plan from `factor` or known `wallId` + `realLengthMeters` |
| `add_device_anchor` | Add a spatial device anchor (light, climate, cover, vacuum, etc.) |
| `remove_object` | Delete any floor, room, wall, opening, furniture, or anchor by `objectId` |

---

## 7. Extending the System (For Future Coding Agents)

- **Adding a new furniture type**:
  1. Add metadata & default dimensions to `FURNITURE_CATALOG` in `src/model/constants.js`.
  2. Add a clean minimalist builder in `BUILDERS` inside `src/renderer/furniture.js`.
  3. Add unit test coverage in `test/model.test.js` and rebuild with `npm run build`.
- **Adding a new schema field**:
  1. Update `src/model/schema/floorplan.schema.json`.
  2. Update `src/model/validation.js`, `src/model/normalization.js`, and `custom_components/house_control/validation.py` in lockstep.
  3. Run `npm test && python3 -m unittest discover -s tests`.
