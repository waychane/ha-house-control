# House Control for Home Assistant

**English** · [简体中文](https://github.com/waychane/ha-house-control/blob/main/README.zh-CN.md)

Control your lights from a 3D floor plan on your Home Assistant dashboard. Drag to rotate the view, tap a lamp to toggle it, or move a slider to dim it. The card uses your existing Home Assistant session and reflects changes in power, brightness, color temperature, and color, including those made by wall switches and automations.

This is an independent port of [House Control by 0xProbability](https://github.com/0xProbabillity/house-control), maintained by waychane.

<!-- ha-marketplace:exclude-start -->
[![Open House Control in your Home Assistant Marketplace](https://my.home-assistant.io/badges/marketplace_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=waychane&repository=ha-house-control&category=plugin)

Use the button above for Home Assistant 2026.11 or later. On earlier versions with HACS installed, [open House Control in HACS](https://my.home-assistant.io/redirect/hacs_repository/?owner=waychane&repository=ha-house-control&category=plugin).
<!-- ha-marketplace:exclude-end -->

<img src="docs/studio-en.png" width="900" alt="The Studio floor plan with six lighting controls and four lights on">

[Mobile view](docs/mobile-en.png) · [Credits and licenses](NOTICE.md)

<!-- ha-marketplace:exclude-start -->
## Install from the Marketplace

1. [Open House Control](https://my.home-assistant.io/redirect/marketplace_repository/?owner=waychane&repository=ha-house-control&category=plugin) and confirm your Home Assistant address. You can also go to **Settings → Marketplace → Add from link** and paste `https://github.com/waychane/ha-house-control`.
2. Connect GitHub if prompted and confirm that you want to add the custom repository. If asked for a type, choose **Dashboard**.
3. Select **House Control**, choose **Install**, then reload your browser. If you manage dashboard resources in YAML, follow the instructions in the installation dialog to register the resource.

House Control is available as a [custom repository](https://www.home-assistant.io/integrations/marketplace/#custom-repositories). Check **Settings → Updates** for new versions.

<details>
<summary>Offline demo and manual installation</summary>

To try the card offline, [download the ZIP](https://github.com/waychane/ha-house-control/archive/refs/heads/main.zip), extract it, and open `preview.html` in a browser. The standalone demo uses Simplified Chinese.

If you install manually, skip the Marketplace installation to avoid loading the card twice.

1. Download [ha-house-control.js](https://raw.githubusercontent.com/waychane/ha-house-control/main/dist/ha-house-control.js) and save it as `/config/www/ha-house-control.js` on your Home Assistant instance. If you just created the `www` directory, restart Home Assistant.
2. Enable **Advanced mode** in your profile. Under **Settings → Dashboards → ⋮ → Resources**, add `/local/ha-house-control.js?v=0.2.0` as a **JavaScript module** and reload your browser. If you manage resources in YAML, follow the [resource registration guide](https://developers.home-assistant.io/docs/frontend/custom-ui/registering-resources/).

</details>
<!-- ha-marketplace:exclude-end -->

## Add the card to a dashboard

Edit your dashboard, choose **Add card**, and search for **House Control**. You can also choose **Manual** and paste this configuration.

```yaml
type: custom:ha-house-control
```

With no bindings, you can try the redesigned Studio floor plan without controlling any devices. Select a room on the plan or in the room selector to focus the view and filter the lights. Choose **All** to return to the full floor. To control real lights, open the card's code editor and add bindings as shown below.

### Connect your lights

Find your entity IDs under **Developer tools → States**. Replace the values on the right with your own IDs. Before saving, check that each switch controls a light you intend to operate.

```yaml
type: custom:ha-house-control
title: Apartment
language: en
bindings:
  main.ceiling: light.example_ceiling
  main.desk: light.example_desk
  hall.ceiling: switch.example_hall
```

| Studio light | Floor plan ID |
| --- | --- |
| Pendant | `main.ceiling` |
| Bedside | `main.bed` |
| Desk | `main.desk` |
| Shelf | `main.shelf` |
| Bathroom | `bath.ceiling` |
| Hall | `hall.ceiling` |

- Once you add a binding, only mapped fixtures respond to controls. The card waits for Home Assistant to report state changes and disables controls for unavailable entities.
- Both `light.*` and `switch.*` support on/off commands. Dimmable lights show a slider when on. The card sends the brightness when you release the slider.
- Omit `language` to follow Home Assistant. The card displays Simplified Chinese for Chinese locales and English for all others.
- No server address or token is needed in YAML. Home Assistant serves files under `www` without authentication. Keep private floor plans and bindings in your dashboard configuration and out of public JavaScript files and repositories.

### Use your own floor plan

Add rooms, doors, windows, furniture, and lights under `plan` using the [original floor plan format](https://github.com/0xProbabillity/house-control/blob/af1d89cc8f8f1346cf33ea770ed459371ae5e238/docs/floor-plan.md). Each room's `rect` contains its starting x and z coordinates, width, and depth in meters.

```yaml
type: custom:ha-house-control
plan:
  name: Study
  rooms:
    - { id: office, name: Study, rect: [0, 0, 4, 3], floor: walnut }
  lights:
    - { id: overhead, name: Pendant, room: office, type: pendant, pos: [2, 1.5], y: 2.1 }
bindings:
  overhead: light.example_office
```

The card ignores device links embedded in imported plans. Only entities listed in `bindings` are active. This version does not include a visual floor plan editor or controls for air conditioners, cameras, TVs, or robot vacuums.

## Build and test

Use Node.js 22.12 or later and npm. Run these commands from the repository root.

```sh
npm ci --ignore-scripts
npm test
npm run build
```

The build produces `dist/ha-house-control.js` with Three.js and license notices included. It runs without a CDN or a separate service. After a manual update, change the version parameter in the resource URL and reload the page.

Chromium tests cover the demo floor plan, tapping lights, the mobile layout, and simulated Home Assistant state changes. Control of physical devices through Home Assistant remains untested. The 3D view requires WebGL 2. If the renderer cannot start, the buttons below the view still work.

## License

[MIT](LICENSE) · Original House Control © 2026 0xProbability · Home Assistant adaptation © 2026 waychane · Three.js © 2010–2026 three.js authors.
