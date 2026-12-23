# House Control for Home Assistant

[English](README.md) · **简体中文**

在 Home Assistant 仪表盘上交互控制 3D 智能家居灯光，并内置 **AI 驱动的 3D 户型建模工作台** —— 只需将一张普通户型平面图发给支持 MCP 的视觉 AI，即可在 Home Assistant 侧边栏中实时看到 3D 户型生成、自然语言微调、一键绑定灯光实体并发布到仪表盘。

本项目基于 [0xProbability 的 House Control](https://github.com/0xProbabillity/house-control) 独立移植与扩展，由 waychane 以 MIT 许可维护。完全向后兼容原有仪表盘卡片配置、演示模式与灯光绑定。

<!-- ha-marketplace:exclude-start -->
[![在你的 Home Assistant 中打开 House Control 的 Marketplace 安装页](https://my.home-assistant.io/badges/marketplace_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=waychane&repository=ha-house-control&category=integration)
[![在 HACS 中打开 House Control](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=waychane&repository=ha-house-control&category=integration)

Home Assistant 2026.11 及以上版本可点击左侧 **Marketplace** 按钮一键安装；旧版 HA 已安装 HACS 的用户请点击右侧 **HACS** 按钮（类型均为 **Integration / 集成**，前后端一体化安装）。
<!-- ha-marketplace:exclude-end -->

<img src="docs/screenshots/apt_100m2_iso.png" width="900" alt="House Control 3D Studio 100㎡ 三室两厅自然原木主题效果">

[纯白建筑模型主题](docs/screenshots/theme_architectural.png) · [简约夜间主题](docs/screenshots/theme_night.png) · [160㎡ 不规则大户型](docs/screenshots/apt_160m2_iso.png) · [手机端布局](docs/screenshots/apt_100m2_mobile.png) · [经典灯光卡片](docs/screenshots/classic_preview.png) · [开源许可与第三方署名](THIRD_PARTY_NOTICES.md)

---

## 核心体验（v0.4.0 原生一体化）

- **单集成一键安装与在线更新**：在 HA Marketplace / HACS 中安装一个集成即可，自动注册 3D 仪表盘卡片、可视化卡片配置器、侧边栏 3D 工作台与官方 MCP / LLM 工具，无需安装 Node.js、无需手写 YAML、无需手动添加 `/local/` 资源。
- **内置侧边栏 3D 工作台（实时同步）**：打开 HA 左侧「**House Control**」，支持一键复制 AI 建模提示词、AI 建模时 WebSocket 实时自动刷新 3D 画面、本地户型图底图叠加核对（图片仅留存在浏览器内存，不上传服务器）、轻量化拖拽/旋转/缩放/比例校准、草稿审核发布与历史版本回滚。
- **接入 Home Assistant 官方 MCP Server（18 个原生工具）**：原生实现 HA 官方 LLM API，在 HA 内置的 **Model Context Protocol Server** 中直接向 Claude、Cursor、Codex、HA Assist 等 AI 暴露创建、批量原子修改（如“把主卧向右扩大 30cm”）、校验、自动修复、2D 俯视 / 3D 等轴 SVG 预览、撤销、发布和区域/实体匹配建议工具。
- **真实 Three.js 三维建筑与 34 类极简家具**：支持矩形、L 形及任意简单多边形房间、非直角斜墙、共享墙体自动去重合并（无 Z-fighting）、门窗真实开洞（普通门/双开门/推拉门/落地窗/飘窗/阳台护栏）、多楼层与视角自动避让前墙；内置 `natural`（自然原木）、`architectural`（纯白建筑）、`night`（简约夜间）三种主题。
- **零 YAML 可视化卡片配置 + 一键灯光绑定**：自动按中英文及别名匹配 HA 区域和灯具，管理员一键确认后即刻生效；添加仪表盘卡片时下拉选择户型和主题即可，后续发布或修改绑定自动实时刷新。
- **隐私与安全优先**：全部运行在用户自有 Home Assistant 中，无需商业 AI API Key；AI 写入默认进入草稿，正式发布需管理员显式确认；设备锚点与真实 HA 控制绑定严格分离，导入外部户型绝不自动触发任何 HA 服务。

---

## 5 分钟上手指南

### 第 1 步：安装 House Control（一体化集成）

<!-- ha-marketplace:exclude-start -->
[![打开 Marketplace 安装页](https://my.home-assistant.io/badges/marketplace_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=waychane&repository=ha-house-control&category=integration)
[![在 HACS 中打开 House Control](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=waychane&repository=ha-house-control&category=integration)

1. 点击上方 **Marketplace**（HA 2026.11+）或 **HACS** 一键安装按钮；也可以手动在「设置 → Marketplace → 从链接添加」或 HACS（**⋮ → 自定义仓库**）中粘贴：
   `https://github.com/waychane/ha-house-control`
   类型选择 **Integration（集成）**。
2. 下载 / 安装 **House Control** 并重启 Home Assistant。
<!-- ha-marketplace:exclude-end -->
3. 前往 **[设置 → 设备与服务 → 添加集成](https://my.home-assistant.io/redirect/config_flow_start/?domain=house_control)**，添加 **House Control 3D Floor Plan**。
4. 刷新浏览器，左侧边栏会出现 **House Control**（3D 工作台，仅管理员可见）。

### 第 2 步：在 HA 中开启官方 MCP Server

1. 前往 **设置 → 设备与服务 → 添加集成**，启用 Home Assistant 官方内置的 **Model Context Protocol Server**（`mcp_server`）。
2. 在该集成的 LLM API 选项（或 Assist 助手配置）中勾选 **House Control 3D Floor Plan**。
3. 在你常用的支持视觉和 MCP 的 AI 客户端（如 Claude Desktop、Cursor、Codex 等）中连接你的 Home Assistant MCP Server 地址与长期访问令牌。

### 第 3 步：发户型图给 AI，在侧边栏实时看 3D 成型

1. 打开 HA 左侧边栏的 **House Control** 3D 工作台，点击右上角 **「复制 AI 提示词」**。
2. 在 AI 客户端里粘贴提示词并上传你的住宅户型平面图。
3. AI 会自动调用 `house_control__*` 工具创建草稿、校验几何、查看 2D/3D 预览并迭代修正；**你在 HA 侧边栏工作台里可以实时看到 3D 户型自动刷新**。
4. 直接用自然语言让 AI 继续微调，例如：
   - *“把主卧向右扩大 30 厘米”*
   - *“客厅和阳台之间改成落地推拉门”*
   - *“沙发旋转 90 度，地板全部换成浅橡木”*
5. 也可以在工作台右侧直接微调家具位置/尺寸/角度、叠加本地户型底图做比例校准。满意后点击 **「确认发布」**。

### 第 4 步：一键绑定 HA 灯光并添加到仪表盘

1. 在侧边栏工作台切到 **「设备绑定」** 标签页，点击 **「自动匹配 HA 实体」**，核对 AI 建议的房间 ↔ HA 区域与灯具实体映射，点击 **「保存绑定」**。
2. 打开任意 Home Assistant 仪表盘 → **编辑仪表盘 → 添加卡片** → 搜索 **House Control**。
3. 在可视化配置面板中直接下拉选择刚才发布的户型与视觉主题（无需手写 YAML），点击保存即可开始 3D 控灯！

---

## 在线更新与卸载

### 在线更新
以后每次发布新的 GitHub Release（例如 `v0.4.1`），Home Assistant 都会在 **设置 → 更新**（或 HACS）中自动推送升级提醒。点击一键更新、重启 HA 并刷新浏览器即可同时升级后端、MCP 工具、侧边栏工作台与仪表盘卡片。

### 卸载
1. 在 **设置 → 设备与服务** 中删除 **House Control 3D Floor Plan** 集成。
2. 在 HACS / Marketplace 中卸载 **House Control**（或删除 `/config/custom_components/house_control`）。
3. 重启 Home Assistant。

---

<details>
<summary>高级 / 开发者选项：离线本地预览、手动 YAML 配置与独立 Node MCP Server</summary>

### 手动 YAML 卡片配置（向后兼容）
除可视化配置器外，仍完全支持 YAML 配置、零配置 Studio 演示模式及旧版内联 `plan:` 格式：

```yaml
type: custom:ha-house-control
plan_id: my_home        # 加载 House Control 集成保存的户型
title: 我的住宅          # 可选覆盖标题
theme: natural          # natural | architectural | night
view_mode: isometric    # isometric | top
low_quality: false      # 老旧平板可设为 true
show_draft: false       # true 时优先显示未发布草稿
```

### 本地离线 Studio 预览与构建测试（需要 Node.js 22.12+ 与 Python 3.12+）

```sh
npm ci --ignore-scripts
npm run build
npm run test:all
python3 -m http.server 8080
```

打开 `http://localhost:8080/studio.html`（离线 3D 工作台，内置 50㎡ / 100㎡ / 160㎡ 三套基准户型）或 `http://localhost:8080/preview.html`（原版灯光演示）。

### 独立 Node MCP Server（无 HA 环境开发调试用）
仓库同时保留了面向无 HA 环境的独立 stdio / 本机 HTTP MCP Server（`mcp/server.js`，含 42 个工具与 4 个资源）：

```sh
node mcp/server.js --data-dir ./.house-control-data
# 或鉴权本机 HTTP 模式：
HOUSE_CONTROL_MCP_TOKEN="replace-with-strong-secret" node mcp/server.js --http --port 3141
```

</details>

---

## 文档与参考

- [`AI-MODELING.md`](AI-MODELING.md) — 面向 AI Agent 的完整建模规范与二次开发指南
- [`src/ai/examples/prompts.md`](src/ai/examples/prompts.md) — 可直接复制的中英文 AI 建模与局部修改提示词
- [`src/model/schema/floorplan.schema.json`](src/model/schema/floorplan.schema.json) — JSON Schema Draft 2020-12
- [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) — 系统架构、HA LLM/MCP API 与 WebSocket 接口文档
- [`docs/TEST_REPORT.md`](docs/TEST_REPORT.md) — 自动化测试报告、三套基准户型截图与 P2 规划
- [`examples/plans/`](examples/plans/) — 50㎡ / 100㎡ / 160㎡ 虚构基准户型（JSON、YAML、二维示意图）
- [`NOTICE.md`](NOTICE.md) 与 [`THIRD_PARTY_NOTICES.md`](THIRD_PARTY_NOTICES.md) — 开源许可与第三方署名清单

## 许可

[MIT](LICENSE) · House Control 原项目 © 2026 0xProbability · Home Assistant 移植与 AI 3D 建模系统 © 2026 waychane · Three.js © 2010–2026 three.js authors.
