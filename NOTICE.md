# Attribution

## House Control

The 3D floor plan, furniture and lighting renderer, floor-plan parser, and Studio example come from [House Control by 0xProbability](https://github.com/0xProbabillity/house-control/tree/af1d89cc8f8f1346cf33ea770ed459371ae5e238), commit `af1d89cc8f8f1346cf33ea770ed459371ae5e238`. Copyright (c) 2026 0xProbability. The [original MIT license](vendor/house-control/LICENSE) is included verbatim.

The source paths below are relative to `vendor/house-control/`.

- `web/src/three/`, `web/src/config.js` and `web/public/plans/studio.json` are copied from that commit.
- `web/src/store.js` contains only the color palettes and vacuum timing helper required by the renderer.
- `web/src/i18n.js` is a small replacement for parser messages. It leaves the host page language unchanged.
- The screenshots show the original Studio model running inside this port.

The Home Assistant custom element, entity mapping, controls, build and tests are part of this independent adaptation by waychane. The app's native Swift clients and cloud connections are not included. No affiliation or endorsement by the original author or Home Assistant is implied.

## Three.js

[Three.js](https://github.com/mrdoob/three.js) 0.186.1 provides WebGL rendering and post-processing. See the [Three.js MIT license](docs/THREE-LICENSE.txt).

The build embeds the MIT notices for House Control, this adaptation and Three.js at the beginning of the distributed JavaScript file. Keep the notices when redistributing it.
