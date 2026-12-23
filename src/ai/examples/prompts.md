# House Control AI Modeling Prompts (Ready to Copy)

Below are copy-pasteable prompts for any vision-capable AI client connected to the **House Control MCP Server** (Claude Desktop, Claude Code, Cursor, or Home Assistant Assist + MCP Server).

---

## 1. 从户型平面图新建 3D 户型（中文提示词）

```text
请根据我上传的住宅户型平面图，通过 House Control MCP 工具为我建立一个结构化的 3D 户型草稿。

请严格按以下步骤执行：
1. 先调用 get_modeling_guide 和 get_furniture_catalog，了解坐标系统、共享墙体规则和家具目录。
2. 分析户型图的方向（北向/入户方向）与比例尺：
   - 如果图上有尺寸标注，请以米（m）为单位准确换算。
   - 如果图上没有尺寸标注，请尽可能保持正确比例，将 metadata.estimatedDimensions 设为 true、metadata.scaleCalibrated 设为 false，绝不要把估算值标记为实测尺寸，并在完成后向我询问一面已知墙体长度用于 calibrate_scale 校准。
3. 使用 create_plan 创建草稿，然后通过 apply_operations 批量创建房间多边形（相邻房间共享精确边界坐标）、独立隔断墙、门窗（区分普通门/双开门/推拉门/阳台落地推拉门/普通窗/落地窗/飘窗）及主要简约家具（不要擅自添加不存在的房间、绿植、人物或杂物）。
4. 对无法确定的结构或尺寸，请标记 uncertain: true 并记录到 metadata.uncertainItems。
5. 调用 validate_plan 检查错误；如有轻微对齐问题可调用 repair_plan 修复。
6. 调用 get_top_view 获取俯视图并与我上传的原图核对，修复明显偏差后再调用 get_isometric_view 检查三维比例。
7. 向我汇报房间面积汇总、待确认项列表，等待我确认后再调用 publish_plan(confirm: true) 正式发布。
```

---

## 2. Create 3D Floor Plan from Image (English Prompt)

```text
Analyze my uploaded residential floor plan image and build an interactive 3D floor plan draft using the House Control MCP tools.

Follow this workflow strictly:
1. Call get_modeling_guide and get_furniture_catalog first.
2. Determine orientation and scale:
   - Use meters ("units": "m") throughout.
   - If no dimension labels exist, preserve visual proportions, set metadata.estimatedDimensions = true and metadata.scaleCalibrated = false, never mark estimates as measured, and ask me for one known wall length afterward to run calibrate_scale.
3. Call create_plan, then use apply_operations in an atomic batch to add room polygons (adjacent rooms must share exact boundary coordinates so shared walls merge cleanly), freestanding partitions, doors/windows (single/double/sliding/balcony_sliding/standard/floor_to_ceiling/bay), and essential minimalist furniture only (no invented rooms, plants, people, or clutter).
4. Mark ambiguous items with uncertain: true and list them in metadata.uncertainItems.
5. Call validate_plan (and repair_plan if needed) until there are zero errors.
6. Call get_top_view to cross-check against my original image, refine any discrepancies, then call get_isometric_view to inspect 3D proportions.
7. Summarize room areas and uncertain items, and wait for my explicit confirmation before calling publish_plan(confirm: true).
```

---

## 3. 自然语言局部修改提示词示例（无需重新生成整套户型）

- `把主卧向右扩大 30 厘米，并同步调整相邻墙体和门窗。`
- `把客厅和阳台之间的隔断改成落地推拉门。`
- `把客厅的沙发顺时针旋转 90 度。`
- `把书房改成儿童房，换一张单人床和一张小书桌。`
- `删除所有装饰物。`
- `把全屋所有房间的地板材质统一换成浅橡木（light_oak）。`
- `保持其他房间不变，只清空并重新布置客厅的家具。`
- `我实测客厅南墙长度是 4.8 米，请据此校准整套户型的比例。`
- `请结合我 Home Assistant 中的区域和设备，生成房间与实体匹配建议（不要自动启用控制）。`
