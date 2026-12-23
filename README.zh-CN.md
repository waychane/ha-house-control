# House Control for Home Assistant

[English](README.md) · **简体中文**

在 Home Assistant 仪表盘上交互控制 3D 智能家居灯光，并支持 **通过视觉 AI + MCP 从普通住宅户型平面图直接生成、局部修改、校验、预览和保存交互式 3D 户型模型**。

本项目基于 [0xProbability 的 House Control](https://github.com/0xProbabillity/house-control) 独立移植与扩展，由 waychane 以 MIT 许可维护。完全向后兼容原有仪表盘卡片配置、演示模式与灯光绑定。

<img src="docs/screenshots/apt_100m2_iso.png" width="900" alt="House Control 3D Studio 100㎡ 三室两厅自然原木主题效果">

[纯白建筑模型主题](docs/screenshots/theme_architectural.png) · [简约夜间主题](docs/screenshots/theme_night.png) · [160㎡ 不规则大户型](docs/screenshots/apt_160m2_iso.png) · [手机端布局](docs/screenshots/apt_100m2_mobile.png) · [经典灯光卡片](docs/screenshots/classic_preview.png) · [开源许可与第三方署名](THIRD_PARTY_NOTICES.md)

---

## 核心功能

- **AI + MCP 驱动建模**：将普通户型图发给支持视觉识别和 MCP 的 AI 客户端（Claude Desktop、Claude Code、Cursor 或 Home Assistant Assist），通过 **42 个标准 MCP 工具**（`stdio` 或本机鉴权 HTTP）或 **Home Assistant 官方 LLM API**（`custom_components/house_control`）完成草稿创建、校验、俯视/斜俯视预览和自然语言局部修改。
- **真实 Three.js 三维建筑生成**：支持矩形、L 形及任意简单多边形房间、非直角斜墙、相邻房间共享墙体自动合并（无重复几何与 Z-fighting）、门窗真实开洞（普通门/双开门/推拉门/阳台落地推拉门/普通窗/落地窗/飘窗）、阳台护栏、独立隔断、多楼层以及随视角自动避让的前方墙体。
- **34 类参数化简约家具库**：覆盖客厅、卧室、餐厨、卫生间与家电，延续 Apple Home / 北欧极简建筑比例模型风格，默认无杂乱绿植或装饰摆件。
- **三种视觉主题**：`natural`（自然原木）、`architectural`（纯白建筑模型）、`night`（简约夜间模式）。
- **轻量校正与本地预览工作室**：打开 `studio.html` 即可离线切换 3D/俯视视角、选择并重命名房间、拖动/缩放/旋转/删除家具、校准比例、撤销重做以及导入导出 JSON / YAML。
- **隐私与安全优先**：全部运行在用户本地或自有 HA 中，无需商业 AI API Key；AI 写入默认进入草稿，正式发布需显式 `confirm: true`；支持版本历史回滚；模型中的设备锚点与真实 HA 控制绑定严格分离，导入外部户型绝不自动触发任何 HA 服务。

---

## 快速开始

### 1. 本地独立 3D 预览（无需 Home Assistant）

```sh
npm ci --ignore-scripts
npm run build
python3 -m http.server 8080
```

浏览器打开：
- `http://localhost:8080/studio.html` — 3D 户型建模预览与轻量校正（内置 50㎡ / 100㎡ / 160㎡ 三套基准户型）
- `http://localhost:8080/preview.html` — 原版 Studio 灯光控制演示

### 2. 连接独立标准 MCP Server（推荐 `stdio`）

在 Claude Desktop / Cursor / Claude Code 等 MCP 客户端中添加：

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

如需启用本机鉴权 Streamable HTTP 模式（默认仅监听 `127.0.0.1`）：

```sh
HOUSE_CONTROL_MCP_TOKEN="请替换为至少12位强口令" node mcp/server.js --http --port 3141
```

如需读取 Home Assistant 区域与设备列表用于中英文自动匹配建议，可在 `env` 中额外配置 `HA_URL` 与 `HA_TOKEN`。

可直接复制使用的 AI 户型建模与局部修改提示词见 [`src/ai/examples/prompts.md`](src/ai/examples/prompts.md)，AI Agent 技术文档见 [`AI-MODELING.md`](AI-MODELING.md)。

### 3. Home Assistant 一体化安装、在线更新与卸载

#### 推荐：通过 HACS / HA Marketplace 安装 Integration（前后端一体化）

[![在 HACS 中打开 House Control](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=waychane&repository=ha-house-control&category=integration)

按 **Integration（集成）** 安装后，集成会自动内置并注册 `<ha-house-control>` 三维卡片资源，无需再单独安装卡片或手动添加 `/local/` 资源 URL。

1. 在 HACS（**⋮ → 自定义仓库**）或 HA Marketplace（**设置 → Marketplace → 从链接添加**）中粘贴 `https://github.com/waychane/ha-house-control`，类型选择 **Integration（集成）**。
2. 下载 **House Control** 并重启 Home Assistant。
3. 在「设置 → 设备与服务 → 添加集成」中搜索并添加 **House Control 3D Floor Plan**。
4. 刷新浏览器，在仪表盘添加 **House Control** 卡片：

```yaml
type: custom:ha-house-control
title: 我的住宅
theme: natural          # natural | architectural | night
low_quality: false      # 老旧平板或低功耗设备可设为 true
plan_id: my_home        # 可选：从 House Control 集成自动加载已发布户型
bindings:
  living.ceiling: light.example_living
  master.ceiling: light.example_master
```

原有 v1 格式的 `plan:` 配置与无绑定 Studio 演示模式保持完全兼容。

5. 在 Home Assistant 官方 **MCP Server** 集成（`mcp_server`）或 Assist 语音助手设置中勾选 **House Control 3D Floor Plan** API，即可让外部 MCP 客户端直接枚举并调用 `house_control__*` 工具。

#### 在线更新
后续每次发布新的 GitHub Release（例如 `v0.3.1`），Home Assistant 都会在「设置 → 更新」（或 HACS）中自动推送升级提醒。点击一键更新、重启 HA 并刷新浏览器即可同时升级后端集成与内置 3D 前端卡片。

#### 卸载
1. 在「设置 → 设备与服务」中删除 **House Control 3D Floor Plan** 集成。
2. 在 HACS / Marketplace 中卸载 **House Control**（或删除 `/config/custom_components/house_control`）。
3. 重启 Home Assistant。

---

## 文档与交付清单

- [`AI-MODELING.md`](AI-MODELING.md) — 面向 AI Agent 的完整建模规范与二次开发指南
- [`src/ai/examples/prompts.md`](src/ai/examples/prompts.md) — 可直接复制的中英文 AI 建模与局部修改提示词
- [`src/model/schema/floorplan.schema.json`](src/model/schema/floorplan.schema.json) — JSON Schema Draft 2020-12
- [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) — 系统架构、MCP 工具与 HA WebSocket/LLM 接口文档
- [`docs/TEST_REPORT.md`](docs/TEST_REPORT.md) — 自动化测试报告、三套基准户型截图与 P2 规划
- [`examples/plans/`](examples/plans/) — 50㎡ / 100㎡ / 160㎡ 虚构基准户型（JSON、YAML、二维示意图）
- [`NOTICE.md`](NOTICE.md) 与 [`THIRD_PARTY_NOTICES.md`](THIRD_PARTY_NOTICES.md) — 开源许可与第三方署名清单

---

## 构建与测试

需要 Node.js 22.12+ 与 Python 3.12+：

```sh
npm ci --ignore-scripts
npm run build
npm run test:all
```

## 许可

[MIT](LICENSE) · House Control 原项目 © 2026 0xProbability · Home Assistant 移植与 AI 3D 建模系统 © 2026 waychane · Three.js © 2010–2026 three.js authors.
