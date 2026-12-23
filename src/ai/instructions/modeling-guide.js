/**
 * Structured AI Modeling Guide served to MCP clients via `get_modeling_guide` and `house-control://guide`.
 */

import { FLOOR_MATERIALS, FURNITURE_CATALOG, ROOM_TYPES, SCHEMA_VERSION, THEMES, WALL_MATERIALS } from '../../model/constants.js';

export function buildModelingGuide() {
  const furnitureByCat = {};
  for (const spec of Object.values(FURNITURE_CATALOG)) {
    furnitureByCat[spec.category] ||= [];
    furnitureByCat[spec.category].push(
      `- \`${spec.type}\` (${spec.zh} / ${spec.name}): default ${spec.dimensions.width}×${spec.dimensions.depth}×${spec.dimensions.height}m, subtypes: ${spec.subtypes.join(', ')}`
    );
  }

  return `# House Control AI 3D Floor Plan Modeling Guide (Schema v${SCHEMA_VERSION})

## Coordinate System & Units
- **Units**: Strictly meters (\`"units": "m"\`).
- **Axes**: Right-handed Y-up:
  - \`+X\` = East (right in 2D floor plan)
  - \`+Z\` = South (down in 2D floor plan)
  - \`+Y\` = Up (height above floor)
- **Origin**: \`[0, 0]\` at North-West (top-left) corner of the floor plan.
- **Rotation**: Degrees (\`0\` = front faces \`+Z\` South, \`90\` = \`+X\` East, \`180\` = \`-Z\` North, \`-90\` / \`270\` = \`-X\` West).

## Single-Source-of-Truth Rule (Rooms & Shared Walls)
- Define every room by its interior boundary \`polygon: [[x, z], ...]\` (at least 3 vertices, simple non-self-intersecting polygon).
- Adjacent rooms MUST share exact edge coordinates (e.g. Room A ends at \`x = 5.2\`, Room B starts at \`x = 5.2\`).
- The engine automatically merges overlapping edges into a single shared interior wall with zero duplicate geometry or Z-fighting.
- Only add explicit \`walls[]\` entries for freestanding partitions (\`kind: "partition"\`), railings, or wall overrides (e.g. thicker \`load_bearing\` walls).
- Place doors and windows using either \`from: [x1, z1], to: [x2, z2]\` lying on a room boundary wall, or \`wallId + offset + width\`.

## Step-by-Step Workflow for Floor Plan Images
1. Determine orientation (North arrow / entrance) and scale.
2. Read dimension annotations or scale bar. If none exist:
   - Preserve accurate visual proportions.
   - Set \`metadata.estimatedDimensions = true\` and \`metadata.scaleCalibrated = false\`.
   - Ask the user for one known wall length and call \`apply_operations\` with \`calibrate_scale\`.
   - NEVER label estimated dimensions as real measurements.
3. Trace the exterior footprint and extract all room polygons (rect, L-shape, irregular polygons).
4. Identify load-bearing walls, interior partitions, balconies, and open kitchens (\`openSides\` or \`kind: "opening"\`).
5. Add doors (\`single\`, \`double\`, \`sliding\`, \`balcony_sliding\`) and windows (\`standard\`, \`floor_to_ceiling\`, \`bay\`).
6. Place essential furniture only (do NOT invent plants, books, people, or clutter).
7. Create a draft using \`create_plan\` + \`apply_operations\` (batch ops in a single call to save tokens and keep changes atomic).
8. Call \`validate_plan\` (and \`repair_plan\` if minor snap/winding fixes are needed).
9. Call \`get_top_view\` and visually compare against the original floor plan image.
10. Fix any layout mismatches using incremental operations (\`apply_operations\` / \`apply_plan_patch\`).
11. Call \`get_isometric_view\` to verify 3D proportions, wall heights, and openings.
12. List all \`uncertain\` structures or estimated dimensions for the user.
13. Wait for explicit user confirmation, then call \`publish_plan\` with \`confirm: true\`.

## Natural Language Local Editing Patterns
Use \`apply_operations\` instead of regenerating the full plan:
- Expand room ("把主卧向右扩大 30 厘米"): \`{ "op": "expand_room", "roomId": "master_bedroom", "direction": "east", "delta": 0.30 }\`
- Change opening to balcony sliding door ("客厅和阳台之间改成落地推拉门"): \`{ "op": "update_opening", "openingId": "...", "kind": "door", "subtype": "balcony_sliding", "sillHeight": 0, "height": 2.35 }\`
- Rotate sofa ("沙发旋转 90 度"): \`{ "op": "rotate_furniture", "furnitureId": "sofa_1", "delta": 90 }\`
- Convert study to kids room ("把书房改成儿童房"): \`{ "op": "update_room", "roomId": "study", "name": "儿童房", "type": "kids_room" }\`
- Remove all decorations ("删除所有装饰物"): \`{ "op": "clear_furniture", "decorativeOnly": true }\`
- Change all floors to light oak ("地板全部换成浅橡木"): \`{ "op": "set_floor_material", "material": "light_oak" }\`
- Rearrange only living room ("保持其他房间不变，只重新布置客厅"): \`clear_furniture\` with \`roomId: "living_room"\` + \`add_furniture\` ops in one atomic batch.

## Supported Enums
- **Themes**: ${THEMES.join(', ')}
- **Room types**: ${ROOM_TYPES.join(', ')}
- **Floor materials**: ${Object.keys(FLOOR_MATERIALS).join(', ')}
- **Wall materials**: ${Object.keys(WALL_MATERIALS).join(', ')}

## Furniture Catalog
${Object.entries(furnitureByCat).map(([cat, lines]) => `### ${cat}\n${lines.join('\n')}`).join('\n\n')}

## Privacy & Safety Rules
- All edits go to a **draft** first; \`publish_plan\` requires explicit \`confirm: true\`.
- Never embed Home Assistant credentials or service commands inside floor plan JSON/YAML.
- Use \`suggest_entity_bindings\` to propose HA Area/Entity matches; active bindings require user approval.
`;
}
