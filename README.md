# Palestre Four Fitness — Landing page

Landing page per **Palestre Four Fitness** (Arezzo e Castiglion Fiorentino), progettata e sviluppata da **CORE829 SRL**.

Stack: React 19 · TypeScript · Vite 8 · Tailwind CSS 4 · Framer Motion 12 · Lenis (smooth scroll).

## Avvio

```bash
npm install
npm run dev       # sviluppo su http://localhost:5173
npm run build     # type-check + build di produzione in dist/
npm run preview   # anteprima della build
npm run lint
```

## Struttura

```
src/
  data/site.ts          ← TUTTI i contenuti: orari, contatti, team, offerte, gift card
  sections/             ← una sezione della pagina per file
  components/brand/     ← logo vettoriale (tracciati generati)
  components/ui/        ← pulsanti, rivelazioni animate, immagini responsive
  components/layout/    ← header, preloader, footer, barra CTA mobile
  lib/motion.ts         ← easing e preset di animazione
public/images/          ← foto ottimizzate WebP (dal sito attuale)
tools/                  ← script di generazione logo, immagini e asset di brand
docs/STRATEGIA.md       ← analisi, strategia di marketing, design system, incongruenze
```

Per aggiornare orari, telefoni, team o offerte modificare solo `src/data/site.ts`.

## Form contatti

Impostare `VITE_FORM_ENDPOINT` (vedi `.env.example`) con un endpoint che accetta POST JSON
(Formspree, Web3Forms, CRM). Senza endpoint il form apre un'email precompilata verso info@fourfitness.it.

## Asset

- `node tools/generate-logo.cjs` — rigenera i tracciati del logo (Cormorant Garamond, SIL OFL).
- `node tools/process-images.cjs <cartella-originali>` — ritagli e export WebP responsive.
- `node tools/generate-brand-assets.cjs` — favicon, apple-touch-icon e immagine Open Graph.

## Qualità

- `prefers-reduced-motion` rispettato (niente preloader, smooth scroll o animazioni).
- Navigazione da tastiera, skip link, focus visibile, ARIA sui controlli interattivi.
- Font self-hosted (nessuna richiesta a Google Fonts, GDPR).
- SEO: meta, Open Graph, dati strutturati `HealthClub` per entrambe le sedi.
