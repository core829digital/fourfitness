// Pipeline immagini: ritagli + export WebP responsive in public/images.
// Uso: node tools/process-images.cjs <cartella-sorgenti>  (immagini originali scaricate da fourfitness.it)
const sharp = require('sharp');
const path = require('path');
const fs = require('fs');
const SRC = process.argv[2];
const OUT = path.resolve(__dirname, '../public/images');
fs.mkdirSync(OUT, { recursive: true });

// crop: frazioni [left, top, width, height] dell'immagine originale
const JOBS = [
  // Interni sede Arezzo
  { id: '66281512', name: 'club-sala-attrezzi', widths: [960, 1280] },
  { id: '79922188', name: 'club-ingresso', widths: [900] },
  { id: '66281547', name: 'club-corsie', widths: [1024] },
  { id: '66281552', name: 'club-functional', widths: [1024] },
  { id: '66281553', name: 'club-functional-2', widths: [1024] },
  { id: '66281545', name: 'club-cardio', widths: [1024] },
  { id: '66281546', name: 'club-isotonici', widths: [1024] },
  { id: '66281544', name: 'club-spogliatoi', widths: [1024] },
  { id: '66281549', name: 'club-docce', widths: [1024] },
  // Allenamento / corsi
  { id: '79790698', name: 'personal-training', widths: [800, 1200] },
  { id: '81556441', name: 'corsi-pilates', widths: [919], crop: [0, 0, 1, 0.54] },
  { id: '86719980', name: 'reformer', widths: [500], crop: [0.54, 0.1, 0.46, 0.82] },
  // Community (foto © LeoBottiFoto)
  { id: '80008197', name: 'community-castello', widths: [960, 1280] },
  { id: '79853184', name: 'community-piazza', widths: [800] },
  { id: '79853204', name: 'community-chiostro', widths: [800] },
  { id: '79853222', name: 'community-torre', widths: [800] },
  // Riconoscimenti
  { id: '84516040', name: 'formen-magazine', widths: [400] },
  // Staff
  ...[
    ['61109784', 'gianni-polvani'], ['61109785', 'sara-beucci'], ['61109786', 'laura-beucci'],
    ['61110536', 'michele-amatucci'], ['79923570', 'linda-ghezzi'], ['79923571', 'filippo-amadori'],
    ['79923572', 'elia-testi'], ['79923574', 'anna-polverini'], ['61110063', 'mirko-bonci'],
    ['61110064', 'cinzia-bruni'], ['61110065', 'andrea-meacci'], ['61110520', 'jessika-santimone'],
    ['76035956', 'vito-mazzone'], ['79923580', 'giuseppe-storani'], ['79923589', 'mirco-sadotti'],
  ].map(([id, n]) => ({ id, name: 'staff/' + n, widths: [480] })),
];

(async () => {
  const files = fs.readdirSync(SRC);
  for (const job of JOBS) {
    const file = files.find((f) => f.includes(job.id));
    if (!file) throw new Error('Manca sorgente ' + job.id);
    let img = sharp(path.join(SRC, file)).rotate();
    const meta = await sharp(path.join(SRC, file)).rotate().toBuffer({ resolveWithObject: true }).then((r) => r.info);
    if (job.crop) {
      const [l, t, w, h] = job.crop;
      const left = Math.round(l * meta.width);
      const top = Math.round(t * meta.height);
      img = img.extract({
        left,
        top,
        width: Math.min(Math.round(w * meta.width), meta.width - left),
        height: Math.min(Math.round(h * meta.height), meta.height - top),
      });
    }
    const buf = await img.toBuffer();
    fs.mkdirSync(path.dirname(path.join(OUT, job.name)), { recursive: true });
    for (const w of job.widths) {
      const out = path.join(OUT, `${job.name}-${w}.webp`);
      const info = await sharp(buf).resize({ width: w, withoutEnlargement: true }).webp({ quality: 78, effort: 6 }).toFile(out);
      console.log(`${job.name}-${w}.webp ${info.width}x${info.height} ${(info.size / 1024).toFixed(0)}KB`);
    }
  }
})();
