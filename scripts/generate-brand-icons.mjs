import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const BRAND_DIR = path.join(ROOT, 'custom_components', 'house_control', 'brand');
const TMP_DIR = path.join(ROOT, '.tmp-brand');

fs.mkdirSync(BRAND_DIR, { recursive: true });
fs.mkdirSync(TMP_DIR, { recursive: true });

const COS30 = Math.cos(Math.PI / 6);
const SIN30 = 0.5;

function makeIso(cx, cy, scale) {
  return (x, y, z) => [
    +(cx + (x - z) * COS30 * scale).toFixed(2),
    +(cy + (x + z) * SIN30 * scale - y * scale).toFixed(2),
  ];
}

function pts(list) {
  return list.map(([x, y]) => `${x},${y}`).join(' ');
}

function boxFaces(iso, x0, y0, z0, x1, y1, z1) {
  // Visible faces from front-isometric camera (+x, +y, +z):
  // Top face (y = y1), Right-front face (x = x1), Left-front face (z = z1)
  const p010 = iso(x0, y1, z0);
  const p110 = iso(x1, y1, z0);
  const p111 = iso(x1, y1, z1);
  const p011 = iso(x0, y1, z1);

  const p100 = iso(x1, y0, z0);
  const p101 = iso(x1, y0, z1);
  const p001 = iso(x0, y0, z1);

  return {
    top: pts([p010, p110, p111, p011]),
    right: pts([p110, p111, p101, p100]), // faces +x (southeast)
    left: pts([p011, p111, p101, p001]),  // faces +z (southwest)
  };
}

function drawBox(iso, x0, y0, z0, x1, y1, z1, colors, stroke = 'none', strokeWidth = 0) {
  const f = boxFaces(iso, x0, y0, z0, x1, y1, z1);
  const st = stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${strokeWidth}" stroke-linejoin="round"` : '';
  return [
    `<polygon points="${f.left}" fill="${colors.left}"${st}/>`,
    `<polygon points="${f.right}" fill="${colors.right}"${st}/>`,
    `<polygon points="${f.top}" fill="${colors.top}"${st}/>`,
  ].join('\n');
}

function renderSvg(variant) {
  const dark = variant === 'dark';
  // Center and scale carefully tuned so the L-shaped 3D floor plan sits dead-center inside the squircle
  const iso = makeIso(250, 176, 72);

  const palette = dark
    ? {
        bgTop: '#252D3A',
        bgBottom: '#131822',
        bgBorder: 'rgba(255,255,255,0.14)',
        bgInnerGlow: 'rgba(255, 198, 109, 0.18)',
        dropShadow: 'rgba(0, 0, 0, 0.58)',
        plinthLeft: '#3E362F',
        plinthRight: '#2B2520',
        plinthTop: '#C9A276',
        floorLiving: 'url(#floorLivingDark)',
        floorBed: 'url(#floorBedDark)',
        floorLine: 'rgba(92, 62, 34, 0.22)',
        wallTop: '#FAF6F0',
        wallLeft: '#DFD7CC',
        wallRight: '#B8AEA2',
        lowWallTop: '#F0EAE1',
        lowWallLeft: '#D3C9BC',
        lowWallRight: '#A89D90',
        glassFill: 'rgba(130, 196, 245, 0.48)',
        glassStroke: 'rgba(225, 245, 255, 0.72)',
        sofaTop: '#9AAEC2',
        sofaLeft: '#798EA3',
        sofaRight: '#5C7084',
        tableTop: '#E7CAA4',
        tableLeft: '#C5A379',
        tableRight: '#9E7E58',
        bedTop: '#ECE7E0',
        bedLeft: '#CCC5BC',
        bedRight: '#ACA49A',
        pillowTop: '#FFFFFF',
        lampGlowOuter: '#FFB038',
        lampGlowMid: '#FFD67A',
        lampCore: '#FFFDF6',
      }
    : {
        bgTop: '#F8F5EF',
        bgBottom: '#E4DCCE',
        bgBorder: 'rgba(60, 50, 40, 0.13)',
        bgInnerGlow: 'rgba(255, 186, 82, 0.24)',
        dropShadow: 'rgba(54, 42, 30, 0.26)',
        plinthLeft: '#9A8672',
        plinthRight: '#786655',
        plinthTop: '#DEC19B',
        floorLiving: 'url(#floorLivingLight)',
        floorBed: 'url(#floorBedLight)',
        floorLine: 'rgba(128, 92, 54, 0.16)',
        wallTop: '#FFFFFF',
        wallLeft: '#EBE4DA',
        wallRight: '#CDC3B5',
        lowWallTop: '#F8F4ED',
        lowWallLeft: '#E1D8CB',
        lowWallRight: '#C4B9AA',
        glassFill: 'rgba(116, 182, 232, 0.46)',
        glassStroke: 'rgba(255, 255, 255, 0.85)',
        sofaTop: '#7C93AA',
        sofaLeft: '#5E758C',
        sofaRight: '#485C70',
        tableTop: '#D9B17E',
        tableLeft: '#B68F5E',
        tableRight: '#947147',
        bedTop: '#F4F1EC',
        bedLeft: '#D7D1C8',
        bedRight: '#BBB4AA',
        pillowTop: '#FFFFFF',
        lampGlowOuter: '#F59E0B',
        lampGlowMid: '#FCD34D',
        lampCore: '#FFFFFF',
      };

  const wallColors = { top: palette.wallTop, left: palette.wallLeft, right: palette.wallRight };
  const lowWallColors = { top: palette.lowWallTop, left: palette.lowWallLeft, right: palette.lowWallRight };

  // L-shaped floor footprint:
  // Living wing: x in [0, 3.55], z in [0, 1.95]
  // Bedroom wing: x in [0, 2.05], z in [1.95, 3.25]
  const baseShadowPoly = pts([
    iso(0.05, -0.34, 0.05),
    iso(3.62, -0.34, 0.05),
    iso(3.62, -0.34, 2.02),
    iso(2.12, -0.34, 2.02),
    iso(2.12, -0.34, 3.32),
    iso(0.05, -0.34, 3.32),
  ]);

  // Plinth sides (L-shaped extrusion y = -0.22..0)
  const plinth = [
    `<polygon points="${pts([iso(3.55, 0, 0), iso(3.55, 0, 1.95), iso(3.55, -0.22, 1.95), iso(3.55, -0.22, 0)])}" fill="${palette.plinthRight}"/>`,
    `<polygon points="${pts([iso(2.05, 0, 1.95), iso(3.55, 0, 1.95), iso(3.55, -0.22, 1.95), iso(2.05, -0.22, 1.95)])}" fill="${palette.plinthLeft}"/>`,
    `<polygon points="${pts([iso(2.05, 0, 1.95), iso(2.05, 0, 3.25), iso(2.05, -0.22, 3.25), iso(2.05, -0.22, 1.95)])}" fill="${palette.plinthRight}"/>`,
    `<polygon points="${pts([iso(0, 0, 3.25), iso(2.05, 0, 3.25), iso(2.05, -0.22, 3.25), iso(0, -0.22, 3.25)])}" fill="${palette.plinthLeft}"/>`,
  ].join('\n');

  // Floor polygons (living + bedroom)
  const floorLivingPoly = pts([iso(0.18, 0, 0.18), iso(3.52, 0, 0.18), iso(3.52, 0, 1.92), iso(0.18, 0, 1.92)]);
  const floorBedPoly = pts([iso(0.18, 0, 1.92), iso(2.02, 0, 1.92), iso(2.02, 0, 3.22), iso(0.18, 0, 3.22)]);

  // Subtle oak floorboard lines
  const plankLines = [];
  for (let z = 0.52; z < 1.85; z += 0.34) {
    const [x1, y1] = iso(0.22, 0, z);
    const [x2, y2] = iso(3.48, 0, z);
    plankLines.push(`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${palette.floorLine}" stroke-width="1.4"/>`);
  }
  for (let z = 2.25; z < 3.15; z += 0.34) {
    const [x1, y1] = iso(0.22, 0, z);
    const [x2, y2] = iso(1.98, 0, z);
    plankLines.push(`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${palette.floorLine}" stroke-width="1.4"/>`);
  }

  // Back-right exterior wall (z: 0..0.20, x: 0..3.55, height 1.24) split around a panoramic window x: [1.18, 2.76], y: [0.34, 1.04]
  const backRightWall = [
    drawBox(iso, 0, 0, 0, 1.18, 1.24, 0.2, wallColors),
    drawBox(iso, 1.18, 0, 0, 2.76, 0.34, 0.2, wallColors),
    `<polygon points="${pts([iso(1.18, 1.04, 0.11), iso(2.76, 1.04, 0.11), iso(2.76, 0.34, 0.11), iso(1.18, 0.34, 0.11)])}" fill="${palette.glassFill}" stroke="${palette.glassStroke}" stroke-width="1.8"/>`,
    `<line x1="${iso(1.97, 1.03, 0.11)[0]}" y1="${iso(1.97, 1.03, 0.11)[1]}" x2="${iso(1.97, 0.35, 0.11)[0]}" y2="${iso(1.97, 0.35, 0.11)[1]}" stroke="${palette.glassStroke}" stroke-width="2.2"/>`,
    drawBox(iso, 1.18, 1.04, 0, 2.76, 1.24, 0.2, wallColors),
    drawBox(iso, 2.76, 0, 0, 3.55, 1.24, 0.2, wallColors),
  ].join('\n');

  // Back-left exterior wall (x: 0..0.20, z: 0.20..3.25, height 1.24)
  const backLeftWall = drawBox(iso, 0, 0, 0.18, 0.2, 1.24, 3.25, wallColors);

  // Minimalist Sofa + Coffee Table in Living Room
  const sofa = [
    drawBox(iso, 1.32, 0, 0.34, 2.72, 0.28, 0.92, { top: palette.sofaTop, left: palette.sofaLeft, right: palette.sofaRight }),
    drawBox(iso, 1.32, 0.28, 0.34, 2.72, 0.56, 0.52, { top: palette.sofaTop, left: palette.sofaLeft, right: palette.sofaRight }),
    drawBox(iso, 1.32, 0.28, 0.52, 1.5, 0.44, 0.92, { top: palette.sofaTop, left: palette.sofaLeft, right: palette.sofaRight }),
    drawBox(iso, 2.54, 0.28, 0.52, 2.72, 0.44, 0.92, { top: palette.sofaTop, left: palette.sofaLeft, right: palette.sofaRight }),
    drawBox(iso, 1.66, 0.08, 1.16, 2.42, 0.22, 1.54, { top: palette.tableTop, left: palette.tableLeft, right: palette.tableRight }),
  ].join('\n');

  // Interior partition wall separating Living Room & Bedroom with clean doorway
  const partitionWall = [
    drawBox(iso, 0.18, 0, 1.84, 1.14, 1.02, 2.0, wallColors),
    drawBox(iso, 1.14, 0.8, 1.84, 1.72, 1.02, 2.0, wallColors),
    drawBox(iso, 1.72, 0, 1.84, 2.05, 1.02, 2.0, wallColors),
  ].join('\n');

  // Minimalist Bed inside Bedroom wing
  const bed = [
    drawBox(iso, 0.34, 0, 2.18, 1.48, 0.28, 3.02, { top: palette.bedTop, left: palette.bedLeft, right: palette.bedRight }),
    drawBox(iso, 0.38, 0.28, 2.26, 0.62, 0.37, 2.56, { top: palette.pillowTop, left: palette.bedLeft, right: palette.bedRight }),
    drawBox(iso, 0.38, 0.28, 2.64, 0.62, 0.37, 2.94, { top: palette.pillowTop, left: palette.bedLeft, right: palette.bedRight }),
  ].join('\n');

  // Cutaway front architectural low walls (seamless mitered corners via unified top cap polygon)
  const frontLowWalls = [
    drawBox(iso, 3.41, 0, 0.2, 3.55, 0.32, 1.95, lowWallColors),
    drawBox(iso, 2.05, 0, 1.83, 3.55, 0.32, 1.95, lowWallColors),
    drawBox(iso, 1.93, 0, 1.95, 2.05, 0.32, 3.25, lowWallColors),
    drawBox(iso, 0, 0, 3.13, 2.05, 0.32, 3.25, lowWallColors),
  ].join('\n');

  // Sleek minimalist standing smart lamp beside the sofa + subtle warm bedside lamp
  const [floorLightX, floorLightY] = iso(1.02, 0.02, 0.85);
  const [lampBaseX, lampBaseY] = iso(0.82, 0.02, 0.56);
  const [lampX, lampY] = iso(0.82, 0.94, 0.56);
  const [bedGlowX, bedGlowY] = iso(0.55, 0.04, 2.12);
  const [bedLampX, bedLampY] = iso(0.54, 0.42, 2.08);

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512">
  <defs>
    <linearGradient id="bgGrad" x1="0" y1="0" x2="0.15" y2="1">
      <stop offset="0%" stop-color="${palette.bgTop}"/>
      <stop offset="100%" stop-color="${palette.bgBottom}"/>
    </linearGradient>

    <radialGradient id="bgAmbient" cx="56%" cy="42%" r="54%">
      <stop offset="0%" stop-color="${palette.bgInnerGlow}"/>
      <stop offset="100%" stop-color="rgba(255,180,70,0)"/>
    </radialGradient>

    <linearGradient id="floorLivingLight" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#EDD4B2"/>
      <stop offset="100%" stop-color="#D7B284"/>
    </linearGradient>
    <linearGradient id="floorBedLight" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#E5CAA6"/>
      <stop offset="100%" stop-color="#CFA97A"/>
    </linearGradient>

    <linearGradient id="floorLivingDark" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#DDB888"/>
      <stop offset="100%" stop-color="#B98E5C"/>
    </linearGradient>
    <linearGradient id="floorBedDark" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#CCA474"/>
      <stop offset="100%" stop-color="#A47B4D"/>
    </linearGradient>

    <radialGradient id="floorPool" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#FFF2BD" stop-opacity="${dark ? '0.72' : '0.64'}"/>
      <stop offset="48%" stop-color="#FFB940" stop-opacity="${dark ? '0.35' : '0.26'}"/>
      <stop offset="100%" stop-color="#FFB940" stop-opacity="0"/>
    </radialGradient>

    <radialGradient id="lampHalo" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="${palette.lampCore}" stop-opacity="1"/>
      <stop offset="28%" stop-color="${palette.lampGlowMid}" stop-opacity="0.94"/>
      <stop offset="62%" stop-color="${palette.lampGlowOuter}" stop-opacity="0.36"/>
      <stop offset="100%" stop-color="${palette.lampGlowOuter}" stop-opacity="0"/>
    </radialGradient>

    <filter id="softBlur" x="-40%" y="-40%" width="180%" height="180%">
      <feGaussianBlur stdDeviation="14"/>
    </filter>
    <filter id="lampBlur" x="-60%" y="-60%" width="220%" height="220%">
      <feGaussianBlur stdDeviation="7"/>
    </filter>
  </defs>

  <!-- Trimmed rounded squircle app tile with transparent corners -->
  <rect x="6" y="6" width="500" height="500" rx="114" ry="114" fill="url(#bgGrad)"/>
  <rect x="6" y="6" width="500" height="500" rx="114" ry="114" fill="url(#bgAmbient)"/>
  <rect x="7.5" y="7.5" width="497" height="497" rx="112.5" ry="112.5" fill="none" stroke="${palette.bgBorder}" stroke-width="3"/>

  <!-- Soft architectural grounding shadow -->
  <polygon points="${baseShadowPoly}" fill="${palette.dropShadow}" filter="url(#softBlur)"/>

  <!-- 3D Floor Plinth -->
  ${plinth}

  <!-- Wood Floors -->
  <polygon points="${floorLivingPoly}" fill="${palette.floorLiving}"/>
  <polygon points="${floorBedPoly}" fill="${palette.floorBed}"/>
  ${plankLines.join('\n  ')}

  <!-- Warm smart-light floor pools -->
  <ellipse cx="${floorLightX}" cy="${floorLightY}" rx="126" ry="74" fill="url(#floorPool)"/>
  <ellipse cx="${bedGlowX}" cy="${bedGlowY}" rx="56" ry="34" fill="url(#floorPool)" opacity="0.65"/>

  <!-- Back Architectural Walls -->
  ${backRightWall}
  ${backLeftWall}

  <!-- Living Room Furniture -->
  ${sofa}

  <!-- Interior Partition Wall with Doorway -->
  ${partitionWall}

  <!-- Bedroom Furniture & Subtle Bedside Lamp -->
  ${bed}
  <g>
    <circle cx="${bedLampX}" cy="${bedLampY}" r="24" fill="url(#lampHalo)" opacity="0.85"/>
    <circle cx="${bedLampX}" cy="${bedLampY}" r="6" fill="${palette.lampCore}"/>
  </g>

  <!-- Front Cutaway Low Walls -->
  ${frontLowWalls}

  <!-- Main Living Minimalist Floor Lamp -->
  <g>
    <ellipse cx="${lampBaseX}" cy="${lampBaseY}" rx="12" ry="7" fill="${dark ? '#6B7280' : '#78716C'}"/>
    <line x1="${lampBaseX}" y1="${lampBaseY}" x2="${lampX}" y2="${lampY}" stroke="${dark ? '#9CA3AF' : '#8C837A'}" stroke-width="4" stroke-linecap="round"/>
    <circle cx="${lampX}" cy="${lampY}" r="62" fill="url(#lampHalo)"/>
    <circle cx="${lampX}" cy="${lampY}" r="22" fill="${palette.lampGlowMid}" opacity="0.6" filter="url(#lampBlur)"/>
    <circle cx="${lampX}" cy="${lampY}" r="14.5" fill="${palette.lampGlowMid}"/>
    <circle cx="${lampX}" cy="${lampY}" r="9.5" fill="${palette.lampCore}"/>
  </g>
</svg>
`;
}

function renderVariant(variant, prefix) {
  const svg = renderSvg(variant);
  const svgPath = path.join(TMP_DIR, `${prefix}.svg`);
  const htmlPath = path.join(TMP_DIR, `${prefix}.html`);
  const rawPngPath = path.join(TMP_DIR, `${prefix}_1024.png`);
  fs.writeFileSync(svgPath, svg, 'utf8');
  fs.writeFileSync(
    htmlPath,
    `<!doctype html><html><head><style>html,body{margin:0;padding:0;width:512px;height:512px;background:transparent;overflow:hidden;}</style></head><body>${svg}</body></html>`,
    'utf8',
  );

  execFileSync(
    'google-chrome',
    [
      '--headless=new',
      '--no-sandbox',
      '--disable-gpu',
      '--hide-scrollbars',
      '--default-background-color=00000000',
      '--force-device-scale-factor=2',
      '--window-size=512,512',
      `--screenshot=${rawPngPath}`,
      `file://${htmlPath}`,
    ],
    { stdio: 'pipe' },
  );

  const out2x = path.join(BRAND_DIR, `${prefix}@2x.png`);
  const out1x = path.join(BRAND_DIR, `${prefix}.png`);

  execFileSync(
    'python3',
    [
      '-c',
      `
from PIL import Image
im = Image.open(${JSON.stringify(rawPngPath)}).convert("RGBA")
im_512 = im.resize((512, 512), Image.Resampling.LANCZOS)
im_512.save(${JSON.stringify(out2x)}, format="PNG", optimize=True)
im_256 = im.resize((256, 256), Image.Resampling.LANCZOS)
im_256.save(${JSON.stringify(out1x)}, format="PNG", optimize=True)
# Verify alpha corners are transparent
px = im_512.getpixel((0, 0))
print("Saved", ${JSON.stringify(prefix)}, "512/256, corner RGBA:", px)
`,
    ],
    { stdio: 'inherit' },
  );
}

renderVariant('light', 'icon');
renderVariant('dark', 'dark_icon');
fs.rmSync(TMP_DIR, { recursive: true, force: true });
