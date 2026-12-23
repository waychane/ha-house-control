# Test & Verification Report

## 1. Automated Test Results

All JavaScript, MCP End-to-End, and Python Home Assistant integration test suites pass with **0 failures**.

| Suite | Command | Tests | Passed | Failed | Coverage |
| --- | --- | ---: | ---: | ---: | --- |
| Existing Lighting Regression | `node --test test/lighting.test.js` | 8 | 8 | 0 | Demo isolation, binding allow-list, no optimistic service calls, color/temp/brightness store, backward compatibility |
| Model, Geometry, Security & HA Matching | `node --test test/model.test.js` | 12 | 12 | 0 | JSON Schema 2020-12, 30+ furniture catalog, self-intersecting/degenerate/overlapping polygons, duplicate IDs, orthogonal & diagonal shared walls, opening bounds/overlaps, furniture out-of-bounds, `repairFloorPlan`, all 7 natural-language local edit scenarios, atomic rollback/`dryRun`/`expectedRevision`, `CorrectionController` undo/redo & scale calibration, JSON/YAML round-trip + prototype-pollution/link scrubbing, legacy migration, bilingual CN/EN HA matching |
| MCP E2E (Real `stdio` + Authenticated HTTP) | `node --test test/mcp.e2e.test.js` | 2 | 2 | 0 | Real `StdioClientTransport` spawning `node mcp/server.js`, enumerating all 42 tools & 4 resources, full lifecycle (`create_plan` → `apply_operations` → `add_door` → `add_window` → `add_furniture` → `validate_plan` → `get_top_view` → `get_isometric_view` → `update_room` expand + `rotate_furniture` → `undo_draft` → `publish_plan` confirmation gate → reload published plan → `suggest_entity_bindings` → `list_revisions` + `restore_revision`), plus HTTP 401 auth enforcement |
| Python HA Custom Integration | `python3 -m unittest discover -s tests -v` | 2 | 2 | 0 | Pure-Python validation on all 3 benchmark residences, official HA `llm.API` registration, admin-only write enforcement, draft-first + explicit publish confirmation, bilingual HA registry matching |
| Headless Chrome Three.js WebGL2 Verification | `node scripts/capture-screenshots.mjs` | 12 renders | 12 | 0 | `WebGL2 active: true`, `Console errors: NONE` across all 3 apartments (iso, top, mobile `390×844`), all 3 themes (`natural`, `architectural`, `night`), and classic `preview.html` regression |

---

## 2. Three Fictional Benchmark Floor Plans

All benchmark plans are **100% fictional** (no real household data) and pass JSON Schema Draft 2020-12 and geometric validation with **0 errors and 0 warnings**.

### Benchmark 1: 50㎡ 一室一厅 (`apt_50m2`)
- **Area**: `50.4 m²` · **Rooms**: `5` · **Walls**: `16` (`7` merged shared walls) · **Openings**: `8` (entry door, bedroom door, sliding kitchen door, bathroom door, balcony sliding glass door, bay window, standard & fixed windows) · **Furniture**: `21` · **Device Anchors**: `4`
- **Files**:
  - Original 2D Schematic: [`examples/plans/apt_50m2_schematic.svg`](../examples/plans/apt_50m2_schematic.svg)
  - Structured JSON: [`examples/plans/apt_50m2.json`](../examples/plans/apt_50m2.json)
  - Corresponding YAML: [`examples/plans/apt_50m2.yaml`](../examples/plans/apt_50m2.yaml)
- **WebGL2 Renders**:
  - Oblique 3D (`Natural`): ![50m² Isometric](screenshots/apt_50m2_iso.png)
  - Top View: ![50m² Top View](screenshots/apt_50m2_top.png)
  - Mobile (`390×844`): ![50m² Mobile](screenshots/apt_50m2_mobile.png)

### Benchmark 2: 100㎡ 三室两厅 (`apt_100m2`)
- **Area**: `100.0 m²` · **Rooms**: `11` · **Walls**: `33` (`19` merged shared walls) · **Openings**: `17` · **Furniture**: `31` · **Device Anchors**: `6`
- **Files**:
  - Original 2D Schematic: [`examples/plans/apt_100m2_schematic.svg`](../examples/plans/apt_100m2_schematic.svg)
  - Structured JSON: [`examples/plans/apt_100m2.json`](../examples/plans/apt_100m2.json)
  - Corresponding YAML: [`examples/plans/apt_100m2.yaml`](../examples/plans/apt_100m2.yaml)
- **WebGL2 Renders**:
  - Oblique 3D (`Natural`): ![100m² Isometric](screenshots/apt_100m2_iso.png)
  - Top View: ![100m² Top View](screenshots/apt_100m2_top.png)
  - Mobile (`390×844`): ![100m² Mobile](screenshots/apt_100m2_mobile.png)

### Benchmark 3: 160㎡ 不规则多房间住宅 (`apt_160m2`)
- **Area**: `164.5 m²` · **Rooms**: `12` (including 8-vertex L-shaped great room, open kitchen with `openSides`, 5-vertex 45° chamfered sunroom study, master suite + cloakroom + master bath, freestanding oak-slat partition) · **Walls**: `43` (`25` merged shared walls) · **Openings**: `16` (including angled 45° floor-to-ceiling window, double entry door, French doors, bay window, balcony sliding door) · **Furniture**: `36` · **Device Anchors**: `6`
- **Files**:
  - Original 2D Schematic: [`examples/plans/apt_160m2_schematic.svg`](../examples/plans/apt_160m2_schematic.svg)
  - Structured JSON: [`examples/plans/apt_160m2.json`](../examples/plans/apt_160m2.json)
  - Corresponding YAML: [`examples/plans/apt_160m2.yaml`](../examples/plans/apt_160m2.yaml)
- **WebGL2 Renders**:
  - Oblique 3D (`Natural`): ![160m² Isometric](screenshots/apt_160m2_iso.png)
  - Top View: ![160m² Top View](screenshots/apt_160m2_top.png)
  - Mobile (`390×844`): ![160m² Mobile](screenshots/apt_160m2_mobile.png)

---

## 3. Visual Themes & Backward Compatibility

- **Architectural Pure White Model**: ![Architectural Theme](screenshots/theme_architectural.png)
- **Minimalist Night Mode**: ![Night Theme](screenshots/theme_night.png)
- **Classic Studio Card Regression (`preview.html`)**: ![Classic Preview](screenshots/classic_preview.png)

---

## 4. Note on Vision Model Recognition Accuracy

Per project verification honesty guidelines:
- This automated environment does not connect to an external commercial vision LLM API, so no real-world third-party floor plan recognition accuracy benchmark was fabricated here.
- Generated schematics from benchmark JSONs were strictly used for structural/rendering/MCP pipeline verification and are **never** claimed as real-world vision recognition accuracy.
- Real-world floor plan recognition depends on the user's connected vision-capable AI client (e.g., Claude, Gemini, GPT-4o) following the workflow in `AI-MODELING.md` and `src/ai/examples/prompts.md`, with mandatory visual cross-checking via `get_top_view`, `get_isometric_view`, `validate_plan`, and explicit `uncertain` item reporting.

---

## 5. Known Limitations & Recommended Next Steps (P2 Roadmap)

1. **Physical Home Assistant Deployment Testing**: The custom integration (`custom_components/house_control`) is verified via Python unit tests against Home Assistant API contracts (`llm.API`, `Store`, `websocket_api`, registries), and should be smoke-tested on a live Home Assistant 2026.x instance with the built-in `mcp_server` integration.
2. **Headless WebGL PNG Export inside MCP**: Currently `get_top_view` and `get_isometric_view` return instant zero-dependency SVG previews (<5ms, Raspberry Pi friendly). Adding an optional PNG rasterization bridge using Chromium/Canvas when available would let vision models inspect full shaded Three.js renders directly inside MCP image blocks.
3. **P2 Feature Extensions**:
   - Apple RoomPlan (`.usdz`/JSON) and CAD `.dxf` importers into `src/importers/`.
   - Additional live HA device controls in `<ha-house-control>` (climate, covers/blinds, media players, robot vacuum live map) beyond existing lighting control.
   - Multi-device collaborative draft locking and live WebSocket push updates when an external MCP client modifies a draft.
