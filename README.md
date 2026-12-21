# House Control for Home Assistant

在 Home Assistant 仪表盘上旋转 3D 户型，点击灯具开关灯，或拖动滑块调节亮度。卡片沿用当前 HA 会话，能跟随墙壁开关和自动化更新亮度、色温和颜色。

这是 waychane 维护的第三方移植，基于 [0xProbability 的 House Control](https://github.com/0xProbabillity/house-control)。两个项目各自独立维护。

<img src="docs/studio.png" width="560" alt="演示公寓的三维户型和六盏灯的控制面板">

[查看手机布局](docs/mobile.png) · [下载单文件卡片](https://raw.githubusercontent.com/waychane/ha-house-control/main/dist/ha-house-control.js) · [上游与许可](NOTICE.md)

## 先试演示

下载仓库并解压，用浏览器打开根目录的 `preview.html`。也可以在 HA 里只填写卡片类型。演示使用原项目的 Studio 示例户型，所有操作仅在当前页面生效。

## 在 HA 里安装

1. 下载 [ha-house-control.js](https://raw.githubusercontent.com/waychane/ha-house-control/main/dist/ha-house-control.js)，放到 HA 的 `/config/www/ha-house-control.js`。如果是首次创建 `www` 目录，重启 HA 让目录生效。
2. 在 HA 个人资料中启用高级模式，进入「设置 → 仪表盘 → 右上角菜单 → 资源」，按 [HA 前端资源说明](https://developers.home-assistant.io/docs/frontend/custom-ui/registering-resources/) 添加 `/local/ha-house-control.js?v=0.1.0`，类型选 JavaScript 模块。刷新浏览器。使用 YAML 管理资源时按官方说明注册。
3. 编辑仪表盘，添加手动卡片，先用以下配置试运行。

```yaml
type: custom:ha-house-control
```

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

把 [上游户型格式](https://github.com/0xProbabillity/house-control/blob/af1d89cc8f8f1346cf33ea770ed459371ae5e238/docs/floor-plan.md) 中的房间、墙上开口、家具和灯具作为 `plan` 对象放进卡片配置。房间矩形的四个数依次为起点 x、起点 z、宽度、进深，单位为米。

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

原型在 Chromium 中验证过演示户型、点灯、移动布局和模拟 HA 状态变化。实际控制需要在自己的 HA 环境中验证。三维渲染需要 WebGL 2，无法创建渲染器时仍可使用下方按钮。

## License

[MIT](LICENSE) · Original House Control © 2026 0xProbability · Home Assistant adaptation © 2026 waychane · Three.js © 2010–2026 three.js authors.
