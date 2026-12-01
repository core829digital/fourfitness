// Contenuti reali estratti da fourfitness.it (dicembre 2026).
// Punto unico di verità: aggiornare qui orari, contatti e offerte.

export const BRAND = {
  name: 'Palestre Four Fitness',
  motto: 'Allenati come i campioni per vincere la sfida con te stesso',
  email: 'info@fourfitness.it',
  instagram: 'https://www.instagram.com/four.fitness.palestre/',
  facebook: 'https://www.facebook.com/four.fitness.palestre',
  handle: '@four.fitness.palestre',
  legal: 'Grinta SSD srl · P.IVA e C.F. 02229880519',
  privacyUrl: 'https://www.iubenda.com/privacy-policy/58701300',
  virtualTourUrl: 'https://www.wearevirtual.it/360/virtualtour/palestrafourfitness/index.htm',
  aspirationTestUrl: 'https://www.mywellness.com/fourfitnessarezzo/aspirationfinder',
  orarioCorsiUrl: 'https://www.fourfitness.it/orario-corsi/',
  welfareUrl: 'https://www.fourfitness.it/benessere-nella-tua-azienda/',
  giftCardUrl: 'https://www.fourfitness.it/scopri-cosa-ti-fa-muovere/gift-card-e-idee-regalo/',
} as const

/** d: giorni della settimana (0 = domenica, come Date.getDay()) */
export type Hours = { days: string; time: string; d: number[] }

export type Location = {
  id: 'arezzo' | 'castiglion'
  city: string
  venue: string
  street: string
  cap: string
  phone: string
  phoneHref: string
  mapsUrl: string
  hours: Hours[]
  highlight: string
}

export const LOCATIONS: Location[] = [
  {
    id: 'arezzo',
    city: 'Arezzo',
    venue: 'Centro Al Magnifico · Multisala',
    street: 'Via Turati 2',
    cap: '52100 Arezzo (AR)',
    phone: '0575 370147',
    phoneHref: 'tel:+390575370147',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Palestre+Four+Fitness+Via+Turati+2+52100+Arezzo',
    hours: [
      { days: 'Lunedì e mercoledì', time: '6:00 – 21:30', d: [1, 3] },
      { days: 'Martedì e giovedì', time: '8:30 – 21:30', d: [2, 4] },
      { days: 'Venerdì', time: '7:00 – 21:30', d: [5] },
      { days: 'Sabato', time: '9:00 – 17:00', d: [6] },
    ],
    highlight: 'Sede completamente rinnovata · Reformer Pilates',
  },
  {
    id: 'castiglion',
    city: 'Castiglion Fiorentino',
    venue: 'Centro Boscatello',
    street: 'Via C. Corinti 59/B',
    cap: '52043 Castiglion Fiorentino (AR)',
    phone: '0575 657251',
    phoneHref: 'tel:+390575657251',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=43.344702,11.918790',
    hours: [
      { days: 'Lunedì e mercoledì', time: '6:00 – 21:00', d: [1, 3] },
      { days: 'Martedì, giovedì e venerdì', time: '8:30 – 21:00', d: [2, 4, 5] },
      { days: 'Sabato', time: '9:30 – 16:00', d: [6] },
    ],
    highlight: 'Area Fitness Outdoor · TRX e Small Class',
  },
]

export const PILLARS = [
  {
    letter: 'F',
    role: 'Personal Trainer',
    area: 'Allenamento',
    text: 'Un Human Touch Trainer segue ogni tua sessione: corregge, motiva e adatta il programma ai tuoi progressi reali.',
  },
  {
    letter: 'O',
    role: 'Osteopata',
    area: 'Postura & Movimento',
    text: 'Valutazione posturale e cura delle articolazioni, per allenarti senza dolore e restare in forma più a lungo.',
  },
  {
    letter: 'u',
    role: 'Dietista',
    area: 'Nutrizione',
    text: 'Consigli nutrizionali nel percorso di ricomposizione corporea: impari a conoscere il tuo corpo e a scegliere il tuo cibo.',
  },
  {
    letter: 'R',
    role: 'Mental Coach',
    area: 'Mindset',
    text: 'Rimuovi gli autosabotaggi — “non ho tempo”, “non ci riuscirò” — e costruisci una costanza che non si spezza.',
  },
] as const

export const JOURNEY = [
  {
    n: '01',
    title: 'Prima Visita',
    text: 'Anamnesi dello stile di vita e test del movimento. Come controllare motore, serbatoio e telaio prima di partire per un viaggio.',
  },
  {
    n: '02',
    title: 'Piano su misura',
    text: 'Allenamento, nutrizione e abitudini costruiti sulle tue esigenze reali. Anche la formula di abbonamento nasce da qui, non prima.',
  },
  {
    n: '03',
    title: 'Allenamento guidato',
    text: 'Chiave elettronica Technogym e app Mywellness: gli attrezzi riconoscono il tuo programma e ogni dato resta registrato.',
  },
  {
    n: '04',
    title: 'Risultati celebrati',
    text: 'Verifiche periodiche con il tuo Trainer: misuriamo i progressi, li commentiamo e li festeggiamo insieme.',
  },
] as const

export const REFORMER_PACKS = [
  { sessions: 10, label: 'Per iniziare', text: 'Scopri i benefici del Reformer e risveglia la muscolatura profonda.' },
  {
    sessions: 20,
    label: 'Il più scelto',
    text: 'La costanza giusta per vedere cambiare tono muscolare e postura.',
    featured: true,
  },
  { sessions: 30, label: 'La trasformazione', text: 'Il Pilates diventa la tua routine: risultati evidenti e duraturi.' },
  { sessions: 40, label: 'Massimo risparmio', text: 'Il costo per singola seduta più basso di tutto l’anno.' },
] as const

export const EXPERIENCE_PASS = [
  { title: 'Consulenza di orientamento & Mindset', detail: '30 minuti con la nostra Mental Coach' },
  { title: 'Sessione di Reformer Pilates', detail: 'Privata o small group, per valutare mobilità e assetto posturale' },
  { title: 'Accesso di prova alla sala attrezzi', detail: 'Programmi di forza seguiti dal Trainer' },
] as const

export const CLASSES = [
  { name: 'Reformer Pilates', tag: 'Max 5–6 persone', kind: 'Mobilità' },
  { name: 'Les Mills', tag: 'Format internazionali', kind: 'Energia' },
  { name: 'Fit&Boxe', tag: 'Formatore nazionale in sede', kind: 'Energia' },
  { name: 'Indoor Cycling', tag: 'Cardio ad alta intensità', kind: 'Energia' },
  { name: 'Functional Small Group', tag: 'Spazi studio dedicati', kind: 'Forza' },
  { name: 'TRX Outdoor', tag: 'Castiglion Fiorentino', kind: 'Forza' },
  { name: 'Yoga', tag: 'Equilibrio corpo e mente', kind: 'Mobilità' },
  { name: 'Pilates', tag: 'Core e postura', kind: 'Mobilità' },
  { name: 'Ginnastica posturale', tag: 'Addio mal di schiena', kind: 'Mobilità' },
  { name: 'Strong & Zumba', tag: 'Ritmo e divertimento', kind: 'Energia' },
  { name: 'Corsi AFA', tag: 'Attività Fisica Adattata', kind: 'Salute' },
  { name: 'Corsi Ragazzi', tag: 'Sport e crescita', kind: 'Salute' },
] as const

export const OFF_SEASON = [
  {
    title: 'Valutazione iniziale',
    text: 'Test specifici su punti di forza e aree di miglioramento per cucirti addosso la programmazione.',
  },
  {
    title: 'Small Group',
    text: 'La preparazione atletica specifica con l’energia di un gruppo ristretto, ogni movimento supervisionato.',
  },
  {
    title: 'Mental Coach',
    text: 'Focus, resilienza e mentalità vincente per i momenti decisivi della stagione.',
  },
] as const

export const AMENITIES = [
  'Attrezzature Technogym',
  'App Mywellness',
  'Armadietti chiusi per tutti',
  'Ambienti climatizzati',
  'Wi-Fi gratuito',
  'Ampio parcheggio gratuito',
  'Igiene e pulizia impeccabili',
  'Area outdoor',
] as const

export type Trainer = { name: string; role: string; bio: string; img: string; founder?: boolean }

export const TEAM: Trainer[] = [
  {
    name: 'Gianni Polvani',
    role: 'Direttore Tecnico · Co-fondatore',
    bio: 'Ex calciatore professionista e laureato in Scienze Motorie. Il suo segreto: restare sempre allievo.',
    img: 'gianni-polvani',
    founder: true,
  },
  {
    name: 'Mirco Sadotti',
    role: 'Personal Trainer · Co-fondatore',
    bio: 'Ex calciatore professionista, con un passato nel Milan e nella Nazionale Italiana Under 21.',
    img: 'mirco-sadotti',
    founder: true,
  },
  {
    name: 'Mirko Bonci',
    role: 'Team Trainer · Co-fondatore',
    bio: 'Formatore nazionale di trainer Fit&Boxe. “Gli unici limiti che abbiamo sono nella nostra testa.”',
    img: 'mirko-bonci',
    founder: true,
  },
  {
    name: 'Sara Beucci',
    role: 'Mental Coach · Comunicazione',
    bio: 'Oltre 20 anni nel fitness. Il suo mood: gentilezza e ottimismo, sempre orientati al risultato.',
    img: 'sara-beucci',
  },
  {
    name: 'Elia Testi',
    role: 'Personal Trainer',
    bio: 'Laurea magistrale in Scienze Motorie con 110 e lode, preparatore atletico attento ai dettagli.',
    img: 'elia-testi',
  },
  {
    name: 'Andrea Meacci',
    role: 'Personal Trainer · Mental Coach',
    bio: 'Esperto del movimento: con lui risultati e motivazione sono assicurati.',
    img: 'andrea-meacci',
  },
  {
    name: 'Anna Polverini',
    role: 'Wellness Trainer',
    bio: 'Grande esperienza e numerose abilitazioni nell’insegnamento di Pilates e Yoga.',
    img: 'anna-polverini',
  },
  {
    name: 'Linda Ghezzi',
    role: 'Trainer Fitness & Wellness',
    bio: 'Musica nel sangue: il Pilates incontra l’energia del ritmo.',
    img: 'linda-ghezzi',
  },
  {
    name: 'Cinzia Bruni',
    role: 'Personal Human Touch Trainer',
    bio: '“Chi si ferma è perduto.” Allenamenti efficaci, allegri e coinvolgenti.',
    img: 'cinzia-bruni',
  },
  {
    name: 'Vito Mazzone',
    role: 'Personal Trainer',
    bio: 'Disciplina e allenamento funzionale, con un percorso adatto a te.',
    img: 'vito-mazzone',
  },
  {
    name: 'Giuseppe Storani',
    role: 'Insegnante di Yoga',
    bio: 'Il suo metodo e la sua calma portano armonia nel tuo allenamento.',
    img: 'giuseppe-storani',
  },
  {
    name: 'Jessika Santimone',
    role: 'Human Touch Trainer',
    bio: 'Il sorriso che ti accoglie a lezione e la grinta delle classi Strong.',
    img: 'jessika-santimone',
  },
  {
    name: 'Filippo Amadori',
    role: 'Trainer',
    bio: 'Gentile e paziente, ti accompagna con la calma di un vero coach.',
    img: 'filippo-amadori',
  },
  {
    name: 'Michele Amatucci',
    role: 'Trainer',
    bio: 'Entusiasmo travolgente per farti scoprire i tuoi superpoteri nascosti.',
    img: 'michele-amatucci',
  },
  {
    name: 'Laura Beucci',
    role: 'Customer Care',
    bio: 'Quasi 20 anni di esperienza: ti accoglie e ti guida verso la migliore esperienza nei nostri centri.',
    img: 'laura-beucci',
  },
]

export const TESTIMONIALS = [
  { quote: 'Una visita come questa non mi è stata fatta mai da nessuna parte, nemmeno dal mio medico!', name: 'Stefano', place: 'Castiglion Fiorentino' },
  { quote: 'Questa palestra mi ha “salvata” almeno due volte nella mia vita, in due momenti difficili.', name: 'Laura', place: 'Arezzo' },
  { quote: 'Ho iniziato finalmente a dormire almeno 7 ore a notte. Prima, se arrivavo a 4, ero fortunato.', name: 'Francesco', place: 'Arezzo' },
  {
    quote: 'Ne ho girate tante di palestre, ma qui si respira un’aria talmente piacevole e diversa che mi invoglia a frequentare anche se non amo le palestre.',
    name: 'Roberta',
    place: 'Arezzo',
  },
  { quote: 'Complimenti, un approccio molto professionale e devo dire che mi ha molto motivato!', name: 'Gabriele', place: 'Castiglion Fiorentino' },
  { quote: 'Non mi era mai capitato in nessuna palestra prima! Veramente bravi!', name: 'Ilenia', place: 'Castiglion Fiorentino' },
] as const

export const GIFT_CARDS = [
  { value: 50, url: 'https://www.paypal.com/ncp/payment/SLHJBRYV7MSPQ' },
  { value: 100, url: 'https://www.paypal.com/ncp/payment/8PWATGH3M4Y74' },
  { value: 200, url: 'https://www.paypal.com/ncp/payment/7BJAZZTGMXC7W' },
  { value: 300, url: 'https://www.paypal.com/ncp/payment/LA2N4D3GVHMSG' },
  { value: 500, url: 'https://www.paypal.com/ncp/payment/QYF5D2EQHETV6' },
] as const

export const GOALS = [
  'Dimagrimento',
  'Tonificazione',
  'Postura e mal di schiena',
  'Reformer Pilates',
  'Performance sportiva',
  'Benessere mentale',
] as const

export const NAV = [
  { href: '#metodo', label: 'Metodo' },
  { href: '#reformer', label: 'Reformer' },
  { href: '#corsi', label: 'Corsi' },
  { href: '#club', label: 'Il Club' },
  { href: '#team', label: 'Team' },
  { href: '#sedi', label: 'Sedi' },
] as const
