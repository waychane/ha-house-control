import { build } from 'esbuild';
import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { dirname } from 'node:path';

const read = path => readFileSync(path, 'utf8').trim();
const notices = [
  'House Control for Home Assistant · https://github.com/waychane/ha-house-control',
  'Based on House Control · https://github.com/0xProbabillity/house-control',
  read('LICENSE'),
  'Three.js · https://threejs.org/',
  read('node_modules/three/LICENSE'),
];

const shared = {
  format: 'esm',
  bundle: true,
  loader: { '.css': 'text' },
  target: ['safari17', 'chrome110', 'firefox115'],
  define: { 'import.meta.env.DEV': 'false' },
  banner: { js: '/*!\n' + notices.join('\n\n') + '\n*/' },
  minify: true,
  legalComments: 'eof',
  logLevel: 'info',
};

await build({
  ...shared,
  entryPoints: ['src/card.js'],
  outfile: 'dist/ha-house-control.js',
});

await build({
  ...shared,
  entryPoints: ['src/editor/studio.js'],
  outfile: 'dist/ha-house-control-studio.js',
});

await build({
  ...shared,
  entryPoints: ['src/editor/ha-panel.js'],
  outfile: 'custom_components/house_control/frontend/ha-house-control-panel.js',
});

// Sync the Lovelace card bundle inside custom_components/house_control/frontend/
const integrationCard = 'custom_components/house_control/frontend/ha-house-control.js';
mkdirSync(dirname(integrationCard), { recursive: true });
copyFileSync('dist/ha-house-control.js', integrationCard);
