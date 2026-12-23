# Third-Party Notices and License Compliance

This project remains licensed under the **MIT License** (see [LICENSE](LICENSE)). All third-party dependencies, upstream codebases, and technical references have been audited for MIT compatibility.

No proprietary assets, paid 3D models, paid textures, or license-incompatible code have been introduced.

---

## 1. Upstream & Bundled Source Code

### House Control (0xProbability)
- **Repository**: https://github.com/0xProbabillity/house-control
- **Commit / Version**: `af1d89cc8f8f1346cf33ea770ed459371ae5e238`
- **License**: MIT License (verbatim copy in `vendor/house-control/LICENSE`)
- **Copyright**: Copyright (c) 2026 0xProbability
- **Scope of Reuse**: Legacy 3D floor plan parser, Studio demo plan, lighting renderer, and WebGL world under `vendor/house-control/`, retained for 100% backward compatibility with existing `<ha-house-control>` dashboards. See [NOTICE.md](NOTICE.md).

---

## 2. Runtime & Build npm Dependencies

| Package | Version | License | Scope of Use |
| --- | --- | --- | --- |
| `three` | `0.186.1` | MIT | WebGL2 3D rendering, `ShapeGeometry` polygon triangulation, `RoundedBoxGeometry`, PBR materials, shadows (`docs/THREE-LICENSE.txt`) |
| `js-yaml` | `4.1.1` | MIT | Safe YAML floor plan import/export using `JSON_SCHEMA` (`src/importers/yaml.js`) |
| `@modelcontextprotocol/sdk` | `1.32.3` | MIT | Standard Model Context Protocol server/client transports (`stdio`, `StreamableHTTPServerTransport`) in `mcp/` |
| `ajv` | `8.20.0` | MIT | JSON Schema Draft 2020-12 validation in Node/MCP/tests (`src/model/schema-validator.js`) |
| `zod` | `4.6.7` | MIT | Runtime MCP tool input schema definitions (`mcp/tools.js`) |
| `esbuild` *(devDependency)* | `0.27.4` | MIT | Bundling `dist/ha-house-control.js` and `dist/ha-house-control-studio.js` |

---

## 3. Open-Source Architectural References

### Homeslice
- **Repository**: https://github.com/headtr1ck/homeslice
- **License**: MIT License
- **Scope of Reference**: Studied Home Assistant's official LLM API registration pattern (`homeassistant.helpers.llm.API`, `llm.Tool`, `llm.async_register_api`, HA 2026.8+ `async_get_tools` hook, and HA `ToolResult`/`ToolAnnotations` compatibility) as well as Home Assistant Floor/Area/Device/Entity registry traversal patterns used to inform our independent implementation in `custom_components/house_control/ai_tools.py` and `custom_components/house_control/matching.py`. No code was copied verbatim without independent re-implementation for House Control's schema and draft/publish workflow.

### NeonPlan 3D
- **Repository**: https://github.com/Mastershort/neonplan3d
- **License**: MIT License
- **Scope of Reference**: Studied room polygon schema ideas (per-room `aliases`, `ceiling_height`, `floor_material`, wall/opening structure) and white-model/natural theme concepts. Implemented independently for House Control's minimalist aesthetic.

### Cabane
- **Repository**: https://github.com/cabane-app/cabane
- **License**: Non-commercial / Custom ("Other")
- **Scope of Reference**: **Product specification and visual/UX workflow reference ONLY** (draft vs. published separation, explicit user confirmation gates, separation of Home Assistant household bindings from model files). **Zero code, zero 3D models, zero textures, and zero assets were copied from Cabane.**

---

## 4. Visual Assets & Procedural Materials
- All 3D furniture models (`src/renderer/furniture.js`) and floor textures (`src/renderer/materials.js`) are 100% procedurally generated in TypeScript/JavaScript using Three.js primitives and HTML5 2D Canvas. No external paid or restricted `.glb`, `.obj`, or texture files are bundled.
