# House Control for Home Assistant

**English** · [简体中文](README.zh-CN.md)

Control your smart home lights from an interactive 3D floor plan on your Home Assistant dashboard — and now **generate, edit, validate, and preview residential 3D floor plans directly from floor plan images using AI + MCP**.

This project is an independent adaptation of [House Control by 0xProbability](https://github.com/0xProbabillity/house-control), maintained by waychane under the MIT License. All existing Dashboard card configs, Studio demo mode, and lighting bindings remain 100% backward compatible.

<img src="docs/screenshots/apt_100m2_iso.png" width="900" alt="100m² 3-bedroom architectural 3D floor plan in House Control Studio">

[Architectural Theme](docs/screenshots/theme_architectural.png) · [Night Theme](docs/screenshots/theme_night.png) · [160㎡ Irregular Residence](docs/screenshots/apt_160m2_iso.png) · [Mobile View](docs/screenshots/apt_100m2_mobile.png) · [Classic Lighting Card](docs/screenshots/classic_preview.png) · [Credits & Notices](THIRD_PARTY_NOTICES.md)

---

## Key Capabilities

- **AI-Driven 3D Modeling via MCP**: Send a residential floor plan image to any vision-capable AI client (Claude Desktop, Claude Code, Cursor, or Home Assistant Assist). The AI models rooms, merged shared walls, doors, windows, bay windows, and furniture through **42 standard MCP tools** (`stdio` or authenticated localhost HTTP) or Home Assistant's **official LLM API** (`custom_components/house_control`).
- **True Three.js 3D Architecture**: Supports rectangular, L-shaped, and arbitrary simple polygon rooms, non-orthogonal angled walls, automatic shared-wall deduplication (zero Z-fighting), real wall cutouts for doors/windows/balcony sliders/bay windows, multi-floor slabs, and camera-aware cutaway walls.
- **34 Parametric Minimalist Furniture Models**: Covers living room, bedroom, dining & kitchen, bathroom, and appliances in Scandinavian architectural scale-model proportions with zero decorative clutter by default.
- **Three Curated Themes**: `natural` (warm white & light oak), `architectural` (pure white scale model), and `night` (minimalist dark studio).
- **Lightweight Correction & Offline Studio**: Open `studio.html` locally to inspect 3D/top views, select and rename rooms, drag/resize/rotate/delete furniture, calibrate scale, undo/redo, and import/export JSON or YAML.
- **Privacy & Safety First**: Runs 100% locally. No commercial AI API keys required, no floor plan image uploads by House Control, draft-first AI writes with explicit `confirm: true` publish gate, revision history/rollback, and strict separation between spatial `DeviceAnchor`s and active Home Assistant entity `bindings`.

---

## Quick Start

### 1. Offline 3D Studio Preview (No Home Assistant Required)

```sh
npm ci --ignore-scripts
npm run build
python3 -m http.server 8080
```

Open:
- `http://localhost:8080/studio.html` — AI 3D Floor Plan Studio (includes 50㎡, 100㎡, and 160㎡ benchmark homes)
- `http://localhost:8080/preview.html` — Classic Studio lighting card demo

### 2. Connect an AI Client via Standalone MCP Server (`stdio`)

Add to your MCP client configuration (Claude Desktop, Cursor, Claude Code, etc.):

```json
{
  "mcpServers": {
    "house-control": {
      "command": "node",
      "args": ["/path/to/ha-house-control/mcp/server.js"],
      "env": {
        "HOUSE_CONTROL_DATA_DIR": "/path/to/ha-house-control/.house-control-data"
      }
    }
  }
}
```

Optional localhost-only authenticated Streamable HTTP mode:

```sh
HOUSE_CONTROL_MCP_TOKEN="replace-with-strong-secret" node mcp/server.js --http --port 3141
```

Optional read-only Home Assistant registry bridge (for bilingual room/area matching): set `HA_URL` and `HA_TOKEN` in `env`.

Copy-pasteable AI prompts for modeling from floor plan images are provided in [`src/ai/examples/prompts.md`](src/ai/examples/prompts.md) and technical agent docs in [`AI-MODELING.md`](AI-MODELING.md).

### 3. Home Assistant Installation, Online Updates & Uninstall

#### Recommended: All-in-One Installation via HACS / HA Marketplace (Integration)

[![Open House Control in HACS](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=waychane&repository=ha-house-control&category=integration)

Installing **House Control** as a single **Integration** automatically bundles and registers the `<ha-house-control>` 3D Dashboard card — no separate Dashboard plugin or manual `/local/` resource URL needed.

1. In HACS (**⋮ → Custom repositories**) or HA Marketplace (**Settings → Marketplace → Add from link**), add `https://github.com/waychane/ha-house-control` with type **Integration**.
2. Download **House Control** and restart Home Assistant.
3. Go to **Settings → Devices & services → Add integration → House Control 3D Floor Plan**.
4. Reload your browser and add the **House Control** card to any dashboard:

```yaml
type: custom:ha-house-control
title: My Home
theme: natural          # natural | architectural | night
low_quality: false      # set true for older tablets / low-power devices
plan_id: my_home        # optional: loads published plan from House Control integration
bindings:
  living.ceiling: light.example_living
  master.ceiling: light.example_master
```

Legacy v1 `plan:` YAML configs and zero-config Studio demo mode continue to work unchanged.

5. To expose House Control tools to external MCP clients via Home Assistant's built-in **MCP Server** integration (`mcp_server`), select **House Control 3D Floor Plan** in your MCP Server or Assist agent LLM API settings.

#### Online Upgrade
Whenever a new GitHub Release (e.g. `v0.3.1`) is published, Home Assistant automatically notifies you under **Settings → Updates** (or HACS). Click **Update**, restart Home Assistant, and refresh your browser — both the backend integration and the bundled 3D frontend card update together.

#### Uninstall
1. Remove **House Control 3D Floor Plan** under **Settings → Devices & services**.
2. Uninstall **House Control** in HACS / Marketplace (or remove `/config/custom_components/house_control`).
3. Restart Home Assistant.

---

## Documentation & Deliverables

- [`AI-MODELING.md`](AI-MODELING.md) — Complete guide for AI agents (coordinates, shared walls, MCP workflow, extension points)
- [`src/ai/examples/prompts.md`](src/ai/examples/prompts.md) — Ready-to-copy CN/EN prompts for floor plan modeling & local edits
- [`src/model/schema/floorplan.schema.json`](src/model/schema/floorplan.schema.json) — JSON Schema Draft 2020-12
- [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) — Architecture, MCP API, HA WebSocket & LLM API reference
- [`docs/TEST_REPORT.md`](docs/TEST_REPORT.md) — Automated tests, 3 benchmark floor plans, WebGL screenshots & P2 roadmap
- [`examples/plans/`](examples/plans/) — Fictional 50㎡, 100㎡, and 160㎡ residences (JSON, YAML, and 2D schematics)
- [`NOTICE.md`](NOTICE.md) & [`THIRD_PARTY_NOTICES.md`](THIRD_PARTY_NOTICES.md) — Licenses & third-party attribution

---

## Build & Test

Requires Node.js 22.12+ and Python 3.12+.

```sh
npm ci --ignore-scripts
npm run build
npm run test:all
```

## License

[MIT](LICENSE) · Original House Control © 2026 0xProbability · Home Assistant adaptation & AI 3D Modeling System © 2026 waychane · Three.js © 2010–2026 three.js authors.
