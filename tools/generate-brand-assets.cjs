// Genera favicon.svg, apple-touch-icon.png e og-image.jpg dai tracciati del logo.
// Uso: node tools/generate-brand-assets.cjs
const fs = require('fs');
const path = require('path');
const sharp = require('sharp');
const root = path.resolve(__dirname, '..');
const src = fs.readFileSync(path.join(root, 'src/components/brand/logoPaths.ts'), 'utf8')
  .replace(/^\/\/.*$/gm, '').replace('export const LOGO =', 'module.exports =').replace(/ as const/g, '');
const m = { exports: {} }; new Function('module', src)(m); const L = m.exports;

const mono = (stroke, fAccent, ink, fill) => L.mono.map((c, i) =>
  `<rect x="${c.x + stroke / 2}" y="${c.y + stroke / 2}" width="${L.square - stroke}" height="${L.square - stroke}" fill="${fill}" stroke="${i === 0 ? fAccent : ink}" stroke-width="${stroke}"/><path d="${c.d}" fill="${ink}"/>`).join('');

// Favicon: monogramma, leggibile anche a 16px
const favicon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-4 -4 108 108"><rect x="-4" y="-4" width="108" height="108" rx="14" fill="#0a0a0b"/>${mono(6, '#d9b27a', '#f4efe4', 'none')}</svg>`;
fs.writeFileSync(path.join(root, 'public/favicon.svg'), favicon);

const stacked = (ink, fAccent) => `<path d="${L.palestre}" fill="${ink}"/>${L.cells.map((c, i) =>
  `<rect x="${c.x + L.stroke / 2}" y="${c.y + L.stroke / 2}" width="${L.square - L.stroke}" height="${L.square - L.stroke}" fill="none" stroke="${i === 0 ? fAccent : ink}" stroke-width="${L.stroke}"/><path d="${c.d}" fill="${ink}"/>`).join('')}<path d="${L.fitness}" fill="${ink}"/>`;

(async () => {
  await sharp(Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-14 -14 128 128" width="180" height="180"><rect x="-14" y="-14" width="128" height="128" fill="#0a0a0b"/>${mono(5, '#d9b27a', '#f4efe4', 'none')}</svg>`))
    .png().toFile(path.join(root, 'public/apple-touch-icon.png'));

  // OG image: foto reale della sala + logo
  const bg = await sharp(path.join(root, 'public/images/club-sala-attrezzi-1280.webp'))
    .resize(1200, 630, { fit: 'cover' }).modulate({ brightness: 0.55, saturation: 0.8 }).toBuffer();
  const overlay = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
    <defs><linearGradient id="g" x1="0" x2="1"><stop offset="0" stop-color="#0a0a0b" stop-opacity="0.92"/><stop offset="0.65" stop-color="#0a0a0b" stop-opacity="0.35"/><stop offset="1" stop-color="#0a0a0b" stop-opacity="0.1"/></linearGradient></defs>
    <rect width="1200" height="630" fill="url(#g)"/>
    <g transform="translate(90 120) scale(2.85)">${stacked('#f4efe4', '#d9b27a')}</g>
    <rect x="430" y="170" width="2" height="290" fill="#d9b27a"/>
    <text x="480" y="285" font-family="Arial Narrow, Arial, sans-serif" font-weight="700" font-size="74" fill="#f4efe4" letter-spacing="-1">ALLENATI COME</text>
    <text x="480" y="365" font-family="Arial Narrow, Arial, sans-serif" font-weight="700" font-size="74" fill="#d9b27a" letter-spacing="-1">I CAMPIONI.</text>
    <text x="482" y="425" font-family="Georgia, serif" font-style="italic" font-size="30" fill="#f4efe4" fill-opacity="0.8">Arezzo · Castiglion Fiorentino</text>
  </svg>`;
  await sharp(bg).composite([{ input: Buffer.from(overlay) }]).jpeg({ quality: 82, mozjpeg: true })
    .toFile(path.join(root, 'public/og-image.jpg'));
  console.log('ok');
})();
