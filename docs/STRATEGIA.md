# Palestre Four Fitness — Landing page

Documento di progetto · CORE829 SRL

## 1. Diagnosi del sito attuale (fourfitness.it)

| Area | Stato | Impatto |
| --- | --- | --- |
| Piattaforma | IONOS MyWebsite, template datato, `maximum-scale=1` (zoom bloccato su mobile) | Percezione low-cost, accessibilità |
| Gerarchia | Home = elenco di banner promozionali senza un percorso logico | Nessun funnel, CTA disperse |
| Proposta di valore | Presente ma sepolta (metodo, team multidisciplinare, Reformer) | Il vero vantaggio competitivo non emerge |
| Immagini | Molte grafiche social con testo incorporato, foto evento datate | Incoerenza visiva |
| Lead | 10+ moduli diversi, captcha, campi ridondanti | Attrito alto in conversione |
| Dati | Incongruenze (vedi §5) | Rischio di fiducia e SEO locale |

## 2. Strategia di marketing

**Big idea — "Il metodo FOUR".** Il nome del brand diventa il metodo: le quattro
caselle del logo (F · O · u · R) diventano i quattro professionisti del percorso
*Full Four Fitness*: Personal Trainer, Osteopata, Dietista, Mental Coach.
Il logo smette di essere un'etichetta e diventa la promessa.

**Posizionamento.** Non "palestra" ma *club del benessere seguito*: allenamento
guidato, misurato (Technogym) e multidisciplinare. Leva emotiva: il motto reale
"Allenati come i campioni per vincere la sfida con te stesso".

**Funnel della pagina (AIDA)**

1. *Attenzione* — Hero con motto, foto reale del club, prove sociali immediate.
2. *Interesse* — Manifesto + Metodo FOUR + Percorso in 4 fasi.
3. *Desiderio* — Reformer (classi da 5–6), Experience Pass, corsi, Off Season, club, team.
4. *Prova* — Testimonianze reali, riconoscimenti, community.
5. *Azione* — Form unico e breve (Prima Visita / Experience Pass), telefono, barra CTA mobile.

**Conversione.** Una sola azione primaria ripetuta ("Prenota la Prima Visita"),
form in 1 schermata con obiettivo selezionabile a chip, CTA telefonica sempre a portata.
Stagionalità: Gift Card in evidenza nel periodo natalizio.

## 3. Design system

- **Palette** derivata dagli spazi reali e dal logo:
  `ink #0A0A0B` (sale nere) · `bone #F4EFE4` (fondo crema del logo) ·
  `sand #D9B27A` (linee oro delle corsie + cornice della F) · `azure #2A7BB6` (blu del logo, uso minimo).
- **Tipografia**: Archivo variabile (asse `wdth` condensato per titoli atletici,
  larghezza normale per il testo) + Cormorant Garamond corsivo per le parole-emozione,
  in continuità con il serif del logo. Font self-hosted (nessuna chiamata a Google: GDPR).
- **Logo**: ricostruito in vettoriale (`tools/generate-logo.cjs`), fedele all'originale.
- **Motion**: easing `[0.22, 1, 0.36, 1]`, rivelazioni a maschera, parallax leggero,
  marquee reattivo alla velocità di scroll, sezioni orizzontali "pinned".
  `prefers-reduced-motion` rispettato ovunque (animazioni e smooth scroll disattivati).

## 4. Architettura sezioni

Header · Hero · Marquee · Manifesto · Metodo FOUR · Percorso · Reformer ·
Experience Pass · Corsi · The Off Season · Il Club · Team · Testimonianze & riconoscimenti ·
Gift Card & Welfare · Sedi e orari · Contatto · Footer · CTA mobile.

## 5. Incongruenze rilevate sul sito attuale (da confermare con il cliente)

1. **Indirizzo Castiglion Fiorentino**: "Via C. Corinti 59B" (pagina Contatti) vs "via Corinti 73/A" (footer). Usato: 59B.
2. **Orari**: i meta-dati strutturati riportano 08:30–22:00 tutti i giorni e domenica 9–13; la pagina "Perché preferire noi" riporta orari diversi. Usati quelli della pagina.
3. **Anni di attività**: "oltre 20 anni" (home), "oltre 25 anni" (promozioni), blog 2022 "20 anni con voi". Usato "20+".
4. **Telefoni**: il tag `tel:` della home punta a Castiglion (0575 657251) mentre la sede principale è Arezzo (0575 370147).
5. **Promo Black Week / Black Friday Reformer** scadute il 30/11: non incluse.
6. **Profili social**: handle `@four.fitness.palestre` dichiarato, URL dedotti.

## 6. Raccomandazioni

- **Shooting fotografico professionale** (sale, Reformer, team, community): è il singolo
  intervento con il maggior impatto sulla percezione premium.
- Collegare il form a un endpoint (variabile `VITE_FORM_ENDPOINT`, compatibile Formspree/Web3Forms)
  o al CRM; senza endpoint il form apre una email precompilata a info@fourfitness.it.
- Google Business Profile allineato a orari e indirizzi definitivi.
