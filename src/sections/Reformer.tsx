import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { Button } from '../components/ui/Button'
import { Img } from '../components/ui/Img'
import { FadeIn, ImageReveal, RevealLines } from '../components/ui/Reveal'
import { REFORMER_PACKS } from '../data/site'
import { EASE, VIEWPORT } from '../lib/motion'

const BENEFITS = [
  { k: 'Core & colonna', v: 'Decompressione vertebrale e stabilità profonda.' },
  { k: 'Tono & postura', v: 'Muscolatura attiva che protegge metabolismo, ossa e articolazioni.' },
  { k: 'Mobilità', v: 'Movimenti fluidi e controllati, senza impatto.' },
]

export function Reformer() {
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], reduce ? ['0%', '0%'] : ['-8%', '8%'])

  return (
    <section ref={ref} id="reformer" className="relative overflow-hidden bg-bone py-24 text-ink sm:py-36" aria-labelledby="reformer-title">
      <div className="container-x grid gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="relative lg:col-span-5">
          <ImageReveal className="relative aspect-[4/5] lg:sticky lg:top-28">
            <motion.div style={{ y }} className="h-[116%] w-full -translate-y-[8%]">
              <Img
                name="reformer"
                widths={[500]}
                width={423}
                height={754}
                alt="Allenamento con il Reformer Pilates nelle palestre Four Fitness"
                className="h-full w-full object-cover object-top"
              />
            </motion.div>
            <span className="absolute top-5 left-5 rounded-full bg-ink px-4 py-2 text-[0.68rem] font-semibold tracking-[0.18em] text-bone uppercase">
              Classi max 5–6 persone
            </span>
          </ImageReveal>
        </div>

        <div className="lg:col-span-7">
          <FadeIn className="mb-6 flex items-center gap-4">
            <span className="font-serif text-lg text-ink/50 italic">03</span>
            <span className="h-px w-10 bg-ink/40" aria-hidden="true" />
            <span className="eyebrow !text-sand-2">Reformer by Four Fitness</span>
          </FadeIn>
          <RevealLines
            id="reformer-title"
            lines={['Forza.', 'Mobilità.', <span key="accent" className="serif-accent text-sand-2">Mindset.</span>]}
            className="display text-[clamp(3.25rem,8vw,7.5rem)]"
          />
          <FadeIn delay={0.1}>
            <p className="mt-8 max-w-xl text-lg leading-relaxed text-ink/75">
              L’unico centro che integra condizionamento fisico, Reformer Pilates e Mental Coaching. Allenarsi a un livello
              superiore non significa consumare le articolazioni per bruciare calorie: significa costruire una struttura solida,
              una colonna flessibile e una mente lucida per i prossimi vent’anni.
            </p>
          </FadeIn>

          <dl className="mt-12 grid gap-px overflow-hidden border border-ink/15 bg-ink/15 sm:grid-cols-3">
            {BENEFITS.map((b, i) => (
              <FadeIn key={b.k} delay={i * 0.08} className="bg-bone p-6">
                <dt className="text-[0.7rem] font-semibold tracking-[0.2em] text-sand-2 uppercase">{b.k}</dt>
                <dd className="mt-3 text-[0.95rem] leading-snug text-ink/80">{b.v}</dd>
              </FadeIn>
            ))}
          </dl>

          <h3 className="mt-16 text-[0.72rem] font-semibold tracking-[0.24em] text-ink/60 uppercase">Scegli il tuo pacchetto</h3>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2">
            {REFORMER_PACKS.map((p, i) => (
              <motion.li
                key={p.sessions}
                initial={reduce ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT}
                transition={{ duration: 0.8, delay: i * 0.07, ease: EASE }}
                whileHover={reduce ? undefined : { y: -6 }}
                className={`relative flex flex-col justify-between gap-6 border p-6 transition-colors duration-500 ${
                  'featured' in p ? 'border-ink bg-ink text-bone' : 'border-ink/15 hover:border-ink/50'
                }`}
              >
                <div className="flex items-baseline justify-between gap-4">
                  <p className="display text-6xl">
                    {p.sessions}
                    <span className="ml-2 align-top text-base tracking-[0.1em]">sedute</span>
                  </p>
                  <span
                    className={`rounded-full px-3 py-1 text-[0.65rem] font-semibold tracking-[0.16em] uppercase ${
                      'featured' in p ? 'bg-sand text-ink' : 'bg-ink/[0.06] text-ink/70'
                    }`}
                  >
                    {p.label}
                  </span>
                </div>
                <p className={`text-[0.95rem] leading-snug ${'featured' in p ? 'text-bone/75' : 'text-ink/70'}`}>{p.text}</p>
              </motion.li>
            ))}
          </ul>

          <FadeIn className="mt-10 flex flex-wrap items-center gap-5">
            <Button href="#contatti" variant="primary" className="!bg-ink !text-bone">
              Richiedi info Reformer
            </Button>
            <p className="text-sm text-ink/60">Pagamento anche rateale · Condizioni in sede</p>
          </FadeIn>
        </div>
      </div>
    </section>
  )
}
