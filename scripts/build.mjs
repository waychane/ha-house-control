import { build } from 'esbuild';
import { readFileSync } from 'node:fs';

const read = path => readFileSync(path, 'utf8').trim();
const notices = [
  'House Control for Home Assistant · https://github.com/waychane/ha-house-control',
  'Based on House Control · https://github.com/0xProbabillity/house-control',
  read('LICENSE'),
  'Three.js · https://threejs.org/',
  read('node_modules/three/LICENSE'),
];

await build({
  entryPoints: ['src/card.js'],
  outfile: 'dist/ha-house-control.js',
  format: 'esm',
  bundle: true,
  loader: { '.css': 'text' },
  target: ['safari17', 'chrome110', 'firefox115'],
  define: { 'import.meta.env.DEV': 'false' },
  banner: { js: '/*!\n' + notices.join('\n\n') + '\n*/' },
  minify: true,
  legalComments: 'eof',
  logLevel: 'info',
});
