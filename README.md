# House Control for Home Assistant

**English** · [简体中文](README.zh-CN.md)

Control your smart home lights from an interactive 3D floor plan on your Home Assistant dashboard — with a built-in **AI-driven 3D Floor Plan Studio**. Send a residential floor plan image to any vision-capable MCP AI client and watch your interactive 3D home build, refine, validate, bind to Home Assistant lights, and publish live right inside Home Assistant.

This project is an independent adaptation of [House Control by 0xProbability](https://github.com/0xProbabillity/house-control), maintained by waychane under the MIT License. All existing Dashboard card configs, Studio demo mode, and lighting bindings remain 100% backward compatible.

<!-- ha-marketplace:exclude-start -->
[![Open House Control in your Home Assistant Marketplace](https://my.home-assistant.io/badges/marketplace_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=waychane&repository=ha-house-control&category=integration)
[![Open House Control in HACS](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=waychane&repository=ha-house-control&category=integration)

Use the **Marketplace** button for Home Assistant 2026.11 or later, or **HACS** on earlier versions (category: **Integration** — bundles both backend and 3D frontend).
<!-- ha-marketplace:exclude-end -->

<img src="docs/screenshots/apt_100m2_iso.png" width="900" alt="100m² 3-bedroom architectural 3D floor plan in House Control Studio">

[Architectural Theme](docs/screenshots/theme_architectural.png) · [Night Theme](docs/screenshots/theme_night.png) · [160㎡ Irregular Residence](docs/screenshots/apt_160m2_iso.png) · [Mobile View](docs/screenshots/apt_100m2_mobile.png) · [Classic Lighting Card](docs/screenshots/classic_preview.png) · [Credits & Notices](THIRD_PARTY_NOTICES.md)

---

## Key Capabilities (v0.4.0 All-in-One Native HA Experience)

- **Single Integration, Zero-YAML Setup & Online Updates**: Install once via HA Marketplace / HACS as an **Integration**. It automatically bundles and registers the `<ha-house-control>` 3D card, visual `<ha-house-control-editor>`, admin sidebar **3D Studio**, and **18 official HA LLM/MCP tools** — no Node.js on your HA host, no manual `/local/` resources, no YAML required.
- **Built-in HA Sidebar 3D Studio (Real-Time Sync)**: Open **House Control** from the Home Assistant sidebar to copy a ready-to-use AI prompt, watch 3D updates stream live via `house_control_plan_updated` events as your AI models, overlay a local-only floor plan reference image (stays strictly in browser memory), nudge/rotate/resize furniture, calibrate scale, review drafts, publish, or roll back revisions.
- **Native Home Assistant MCP Server Integration (18 Tools)**: Implements Home Assistant's official LLM API (`llm.API` + `async_get_tools`) so HA's built-in **Model Context Protocol Server** (`mcp_server`) exposes plan creation, atomic natural-language edits (e.g. *"expand master bedroom 30cm east"*), validation, auto-repair, pure-Python 2D Top & 3D Isometric SVG previews, undo/discard, publishing, and bilingual HA registry binding suggestions directly to Claude, Cursor, Codex, or HA Assist.
- **True Three.js 3D Architecture & 34 Minimalist Furniture Models**: Supports rectangular, L-shaped, and arbitrary simple polygon rooms, angled walls, automatic shared-wall deduplication (zero Z-fighting), real door/window/balcony/bay-window cutouts, multi-floor slabs, and camera-aware cutaway walls across three Scandinavian architectural themes: `natural`, `architectural`, and `night`.
- **Visual Card Editor & One-Click Light Binding**: Automatically suggests CN/EN HA Area and light entity bindings for admin approval. Add the card visually from any dashboard and pick your plan and theme from dropdowns — published updates refresh every dashboard automatically.
- **Privacy & Safety First**: Runs 100% on your own Home Assistant instance with no commercial AI API keys and zero external image uploads. AI writes always land in drafts, publishing requires admin confirmation (`confirm: true`), and spatial `DeviceAnchor`s are strictly isolated from active HA entity bindings.

---

## 5-Minute Quick Start

### Step 1: Install House Control (All-in-One Integration)

<!-- ha-marketplace:exclude-start -->
[![Open House Control in your Home Assistant Marketplace](https://my.home-assistant.io/badges/marketplace_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=waychane&repository=ha-house-control&category=integration)
[![Open House Control in HACS](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=waychane&repository=ha-house-control&category=integration)

1. Click the **Marketplace** (HA 2026.11+) or **HACS** button above, or manually add:
   `https://github.com/waychane/ha-house-control`
   with category **Integration**.
2. Download / install **House Control** and restart Home Assistant.
<!-- ha-marketplace:exclude-end -->
3. Go to **[Settings → Devices & services → Add integration](https://my.home-assistant.io/redirect/config_flow_start/?domain=house_control)** and add **House Control 3D Floor Plan**.
4. Reload your browser — **House Control** now appears in your Home Assistant sidebar (admin-only 3D Studio).

### Step 2: Enable Home Assistant's Built-in MCP Server

1. Go to **Settings → Devices & services → Add integration** and add Home Assistant's official **Model Context Protocol Server** (`mcp_server`).
2. Select **House Control 3D Floor Plan** in your MCP Server (or Assist agent) LLM API settings.
3. Connect your vision-capable MCP client (Claude Desktop, Cursor, Codex, etc.) to your Home Assistant MCP Server endpoint.

### Step 3: Send a Floor Plan Image to AI & Watch It Build Live

1. Open **House Control** in the HA sidebar and click **Copy AI Prompt**.
2. Paste the prompt into your AI client along with your residential floor plan image.
3. The AI calls `house_control__*` tools to draft, validate, inspect 2D/3D SVG previews, and refine the model — while your **HA sidebar 3D Studio refreshes live on every step**.
4. Refine naturally in chat (e.g. *"expand the master bedroom 30cm to the right"*, *"change the balcony opening to a floor-to-ceiling sliding door"*, *"rotate the sofa 90° and switch all floors to light oak"*), or fine-tune furniture and scale directly in the sidebar. Click **Publish** when satisfied.

### Step 4: Bind HA Lights & Add the Dashboard Card Visually

1. In the sidebar Studio, open the **Bindings** tab, click **Suggest HA Bindings**, review the matched rooms and lights, and click **Save Bindings**.
2. On any Home Assistant dashboard, click **Edit Dashboard → Add Card → House Control**.
3. Pick your published floor plan and preferred theme in the visual editor — no YAML needed!

---

## Online Upgrade & Uninstall

### Online Upgrade
Whenever a new GitHub Release (e.g. `v0.4.1`) is published, Home Assistant automatically notifies you under **Settings → Updates** (or HACS). Click **Update**, restart Home Assistant, and refresh your browser — the backend integration, MCP tools, sidebar Studio, and dashboard card update together.

### Uninstall
1. Remove **House Control 3D Floor Plan** under **Settings → Devices & services**.
2. Uninstall **House Control** in HACS / Marketplace (or remove `/config/custom_components/house_control`).
3. Restart Home Assistant.

---

<details>
<summary>Advanced / Developer Mode: Offline Studio, YAML Config & Standalone Node MCP Server</summary>

### Manual YAML Card Config (Backward Compatible)
In addition to the visual card editor, YAML config, zero-config Studio demo mode, and legacy inline `plan:` configs remain 100% supported:

```yaml
type: custom:ha-house-control
plan_id: my_home        # loads saved plan from House Control integration
title: My Home          # optional title override
theme: natural          # natural | architectural | night
view_mode: isometric    # isometric | top
low_quality: false      # set true for older tablets / low-power devices
show_draft: false       # set true to preview unpublished drafts on the card
```

### Offline 3D Studio & Local Development (Requires Node.js 22.12+ & Python 3.12+)

```sh
npm ci --ignore-scripts
npm run build
npm run test:all
python3 -m http.server 8080
```

Open `http://localhost:8080/studio.html` (offline Studio with 50㎡ / 100㎡ / 160㎡ benchmark homes) or `http://localhost:8080/preview.html` (classic lighting demo).

### Standalone Node MCP Server (Non-HA Development)
The repository also includes a standalone Node.js MCP server (`mcp/server.js`, 42 tools + 4 resources) for local non-HA workflows:

```sh
node mcp/server.js --data-dir ./.house-control-data
# Or authenticated localhost-only Streamable HTTP mode:
HOUSE_CONTROL_MCP_TOKEN="replace-with-strong-secret" node mcp/server.js --http --port 3141
```

</details>

---

## Documentation & Deliverables

- [`AI-MODELING.md`](AI-MODELING.md) — Complete guide for AI agents (coordinates, shared walls, MCP workflow, extension points)
- [`src/ai/examples/prompts.md`](src/ai/examples/prompts.md) — Ready-to-copy CN/EN prompts for floor plan modeling & local edits
- [`src/model/schema/floorplan.schema.json`](src/model/schema/floorplan.schema.json) — JSON Schema Draft 2020-12
- [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) — Architecture, HA LLM/MCP API & WebSocket reference
- [`docs/TEST_REPORT.md`](docs/TEST_REPORT.md) — Automated tests, 3 benchmark floor plans, WebGL screenshots & P2 roadmap
- [`examples/plans/`](examples/plans/) — Fictional 50㎡, 100㎡, and 160㎡ residences (JSON, YAML, and 2D schematics)
- [`NOTICE.md`](NOTICE.md) & [`THIRD_PARTY_NOTICES.md`](THIRD_PARTY_NOTICES.md) — Licenses & third-party attribution

## License

[MIT](LICENSE) · Original House Control © 2026 0xProbability · Home Assistant adaptation & AI 3D Modeling System © 2026 waychane · Three.js © 2010–2026 three.js authors.
