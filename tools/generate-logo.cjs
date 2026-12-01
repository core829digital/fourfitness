// Converte i testi del logo in tracciati SVG (Cormorant Garamond) e genera il modulo TS.
// Uso: node tools/generate-logo.cjs
const opentype = require('opentype.js');
const fs = require('fs');
const path = require('path');
const root = path.resolve(__dirname, '..');
const fontDir = path.join(root, 'node_modules/@fontsource/cormorant-garamond/files');
const out = path.join(root, 'src/components/brand/logoPaths.ts');
const semibold = opentype.loadSync(fontDir + '/cormorant-garamond-latin-600-normal.woff');
const medium = opentype.loadSync(fontDir + '/cormorant-garamond-latin-500-normal.woff');
const r = (n) => Math.round(n * 100) / 100;

// Testo adattato a una larghezza esatta, con tracking uniforme.
function fitWord(font, text, x, baseline, width, capH) {
  const size = capH / (font.tables.os2.sCapHeight / font.unitsPerEm);
  const glyphs = font.stringToGlyphs(text);
  const scale = size / font.unitsPerEm;
  const inkW = glyphs.reduce((a, g) => a + g.advanceWidth * scale, 0);
  const tracking = (width - inkW) / (glyphs.length - 1);
  let cx = x; const parts = [];
  glyphs.forEach((g, i) => {
    const p = g.getPath(cx, baseline, size);
    parts.push(p.toPathData(2));
    cx += g.advanceWidth * scale + (i < glyphs.length - 1 ? tracking : 0);
  });
  // correzione bearing: riallinea bbox all'area richiesta
  return { d: parts.join(''), size };
}
function bbox(font, text, size) {
  const p = font.getPath(text, 0, 0, size); return p.getBoundingBox();
}
// Lettera centrata otticamente in un box
function centered(font, ch, cx, cy, capH) {
  const size = capH / (font.tables.os2.sCapHeight / font.unitsPerEm);
  const b = bbox(font, ch, size);
  const x = cx - (b.x1 + b.x2) / 2; const y = cy - (b.y1 + b.y2) / 2;
  return font.getPath(ch, x, y, size).toPathData(2);
}
// --- Layout impilato (fedele all'originale) viewBox 0 0 100 132
const W = 100, sq = 45, gap = 10, sw = 3.2;
const capWord = 11.5;
const top = fitWord(semibold, 'PALESTRE', 0, capWord, W, capWord);
const r1 = capWord + 7, r2 = r1 + sq + gap;
const bottomBase = r2 + sq + 7 + capWord;
const bot = fitWord(semibold, 'FITNESS', 0, bottomBase, W, capWord);
const cells = [
  { ch: 'F', x: 0, y: r1 }, { ch: 'O', x: sq + gap, y: r1 },
  { ch: 'u', x: 0, y: r2 }, { ch: 'R', x: sq + gap, y: r2 },
].map(c => ({ ...c, d: centered(medium, c.ch, c.x + sq / 2, c.y + sq / 2 + (c.ch === 'u' ? 0 : 0), c.ch === 'u' ? 17 : 22) }));
// La 'u' minuscola: allineo la baseline a quella delle maiuscole
{
  const size = 22 / (medium.tables.os2.sCapHeight / medium.unitsPerEm);
  const bR = bbox(medium, 'R', size);
  const uSize = size * 1.3;
  const bu = bbox(medium, 'u', uSize);
  const baseY = r2 + sq / 2 - (bR.y1 + bR.y2) / 2; // baseline usata dalla R
  const x = sq / 2 - (bu.x1 + bu.x2) / 2;
  cells[2].d = medium.getPath('u', x, baseY, uSize).toPathData(2);
}
// --- Monogramma (solo griglia) viewBox 0 0 100 100
const mono = [
  { ch: 'F', x: 0, y: 0 }, { ch: 'O', x: sq + gap, y: 0 }, { ch: 'u', x: 0, y: sq + gap }, { ch: 'R', x: sq + gap, y: sq + gap },
].map(c => {
  const size = 22 / (medium.tables.os2.sCapHeight / medium.unitsPerEm);
  const bR = bbox(medium, 'R', size);
  const s2 = c.ch === 'u' ? size * 1.3 : size;
  const b = bbox(medium, c.ch, s2);
  const baseY = c.y + sq / 2 - (bR.y1 + bR.y2) / 2;
  const x = c.x + sq / 2 - (b.x1 + b.x2) / 2;
  return { ...c, d: medium.getPath(c.ch, x, baseY, s2).toPathData(2) };
});
const H = r(bottomBase + 0.5);
const ts = `// File generato da tools/logo — tracciati vettoriali del logo Palestre Four Fitness.
// Font: Cormorant Garamond (SIL OFL). Non modificare a mano.
export const LOGO = {
  width: ${W},
  height: ${H},
  square: ${sq},
  gap: ${gap},
  stroke: ${sw},
  rows: [${r(r1)}, ${r(r2)}] as const,
  palestre: ${JSON.stringify(top.d)},
  fitness: ${JSON.stringify(bot.d)},
  cells: ${JSON.stringify(cells.map(c => ({ ch: c.ch, x: c.x, y: r(c.y), d: c.d })))},
  mono: ${JSON.stringify(mono.map(c => ({ ch: c.ch, x: c.x, y: c.y, d: c.d })))},
} as const;
`;
fs.writeFileSync(out, ts);
console.log('ok height', H, 'bytes', ts.length);
