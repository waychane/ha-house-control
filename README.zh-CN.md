# House Control for Home Assistant

[English](https://github.com/waychane/ha-house-control/blob/main/README.md) · **简体中文**

在 Home Assistant 仪表盘上拖动旋转 3D 户型，点击灯具开关灯，拖动滑块调节亮度。卡片沿用当前 HA 登录状态。用墙壁开关或自动化控制灯光时，户型里的灯也会同步显示开关状态、亮度、色温和颜色。

这是 waychane 维护的第三方移植，基于 [0xProbability 的 House Control](https://github.com/0xProbabillity/house-control)。两个项目各自独立维护。

<!-- ha-marketplace:exclude-start -->
[![在你的 Home Assistant 中打开 House Control 的 Marketplace 安装页](https://my.home-assistant.io/badges/marketplace_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=waychane&repository=ha-house-control&category=plugin)

Home Assistant 2026.11 及以上版本可点击上方按钮。旧版 HA 已安装 HACS 的用户可用 [HACS 入口](https://my.home-assistant.io/redirect/hacs_repository/?owner=waychane&repository=ha-house-control&category=plugin)。
<!-- ha-marketplace:exclude-end -->

<img src="docs/studio.png" width="900" alt="演示公寓的三维户型和六盏灯的控制面板">

[查看手机布局](docs/mobile.png) · [上游与许可](NOTICE.md)

<!-- ha-marketplace:exclude-start -->
## 通过 Marketplace 安装

1. [打开 House Control 安装页](https://my.home-assistant.io/redirect/marketplace_repository/?owner=waychane&repository=ha-house-control&category=plugin)，确认自己的 HA 地址。也可以在「设置 → Marketplace → 从链接添加」中粘贴 `https://github.com/waychane/ha-house-control`。
2. 按提示连接 GitHub，确认添加自定义仓库。如果要求选择类型，请选「仪表盘（Dashboard）」。
3. 选择 **House Control**，点击「安装」。安装完成后刷新浏览器。使用 YAML 管理仪表盘资源的用户，需要按安装对话框的提示注册资源。

当前通过自定义仓库分发，无需等待目录收录。后续版本可在「设置 → 更新」中查看。[Marketplace 官方说明](https://www.home-assistant.io/integrations/marketplace/#custom-repositories)

<details>
<summary>离线演示与手动安装</summary>

想先体验，可以[下载仓库压缩包](https://github.com/waychane/ha-house-control/archive/refs/heads/main.zip)，解压后用浏览器打开根目录的 `preview.html`。

如果选择手动安装，请勿同时通过 Marketplace 加载同一张卡片。

1. 下载 [ha-house-control.js](https://raw.githubusercontent.com/waychane/ha-house-control/main/dist/ha-house-control.js)，放到 HA 的 `/config/www/ha-house-control.js`。如果是首次创建 `www` 目录，重启 HA 让目录生效。
2. 在 HA 个人资料中启用高级模式，进入「设置 → 仪表盘 → 右上角菜单 → 资源」，按 [HA 前端资源说明](https://developers.home-assistant.io/docs/frontend/custom-ui/registering-resources/) 添加 `/local/ha-house-control.js?v=0.2.0`，类型选 JavaScript 模块。刷新浏览器。使用 YAML 管理资源时按官方说明注册。

</details>
<!-- ha-marketplace:exclude-end -->

## 添加到仪表盘

编辑仪表盘，选择「添加卡片」，搜索 **House Control**。也可以添加手动卡片，填写以下配置。

```yaml
type: custom:ha-house-control
```

未绑定设备时，卡片显示重新设计的 Studio 示例户型，操作只在当前页面生效。点击户型里的房间或选择房间名称，画面会拉近，只显示该房间的灯。选择「全部」即可回到整层视图。要控制家里的灯，打开卡片的代码编辑器，按下方示例添加绑定。

### 绑定自己的灯

在 HA 的「开发者工具 → 状态」里找到实际实体 ID，替换示例右侧的值。保存前确认开关对应的是可以直接操作的照明设备。

```yaml
type: custom:ha-house-control
title: 公寓
language: zh-Hans
bindings:
  main.ceiling: light.example_ceiling
  main.desk: light.example_desk
  hall.ceiling: switch.example_hall
```

| 示例灯具 | 户型中的 ID |
| --- | --- |
| 主灯 | `main.ceiling` |
| 床头灯 | `main.bed` |
| 书桌灯 | `main.desk` |
| 书架灯带 | `main.shelf` |
| 浴室灯 | `bath.ceiling` |
| 玄关灯 | `hall.ceiling` |

- 有任意绑定后，只有绑定过的灯具可控。灯光跟随 HA 状态回报。实体不可用时禁用操作。
- `light.*` 支持开关，支持调光的灯在打开后显示滑块。`switch.*` 只提供开关。滑块松开后发送亮度。
- `language` 可省略，跟随 HA 语言。中文使用简体，其他语言使用英文。
- 不需要在 YAML 中填写地址或令牌。HA 的 `www` 目录可被未经认证的请求访问，请将私人户型和绑定放在仪表盘配置中，避免写入公开 JS 或上传到仓库。

### 自定义户型

参照[原项目的户型格式](https://github.com/0xProbabillity/house-control/blob/af1d89cc8f8f1346cf33ea770ed459371ae5e238/docs/floor-plan.md)，在卡片配置的 `plan` 里填写房间、门窗、家具和灯具。`rect` 的四个数依次为起点 x、起点 z、宽度、进深，单位为米。

```yaml
type: custom:ha-house-control
plan:
  name: 书房
  rooms:
    - { id: office, name: 书房, rect: [0, 0, 4, 3], floor: walnut }
  lights:
    - { id: overhead, name: 吊灯, room: office, type: pendant, pos: [2, 1.5], y: 2.1 }
bindings:
  overhead: light.example_office
```

原版户型中的设备链接不会自动生效。当前版本只读取 `bindings` 指定的实体，不提供图形化户型编辑器、空调、摄像头、电视或扫地机器人控制。

## 构建与验证

使用 Node.js 22.12+ 和 npm。在仓库根目录执行以下命令。

```sh
npm ci --ignore-scripts
npm test
npm run build
```

产物为 `dist/ha-house-control.js`，内含 Three.js 和许可文本，无需 CDN 或额外服务。更新文件后更改资源 URL 的版本参数并刷新。

已在 Chromium 中测试演示户型、点击灯具、手机布局和模拟的 HA 状态变化。尚未在真实 HA 环境中测试设备控制。三维渲染需要 WebGL 2，无法创建渲染器时仍可使用下方按钮。

## 许可

[MIT](LICENSE) · House Control 原项目 © 2026 0xProbability · Home Assistant 移植版 © 2026 waychane · Three.js © 2010–2026 three.js authors.
