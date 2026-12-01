import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { Img } from '../components/ui/Img'
import { FadeIn, ImageReveal } from '../components/ui/Reveal'
import { TESTIMONIALS } from '../data/site'
import { EASE } from '../lib/motion'

const PROOF = [
  { k: 'Top 150', v: 'Tra le 150 migliori palestre d’Italia', s: 'For Men Magazine · Cairo Editore' },
  { k: '2022', v: 'Nasce la Foresta Four Fitness', s: 'Con ZeroCO2, per un futuro più verde' },
  { k: 'Technogym', v: 'Allenamenti computerizzati e app Mywellness', s: 'Ogni progresso misurato nel tempo' },
]

export function Testimonials() {
  const reduce = useReducedMotion()
  const [i, setI] = useState(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (paused || reduce) return
    const id = window.setInterval(() => setI((v) => (v + 1) % TESTIMONIALS.length), 6500)
    return () => window.clearInterval(id)
  }, [paused, reduce])

  const q = TESTIMONIALS[i]

  return (
    <section className="relative overflow-hidden bg-ink-2 py-24 sm:py-36" aria-labelledby="voci-title">
      <div className="container-x">
        <FadeIn className="mb-12 flex items-center gap-4">
          <span className="font-serif text-lg text-mute italic">09</span>
          <span className="h-px w-10 bg-sand/60" aria-hidden="true" />
          <h2 id="voci-title" className="eyebrow">
            Parola ai nostri iscritti
          </h2>
        </FadeIn>

        <div
          className="grid gap-12 lg:grid-cols-12"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
        >
          <div className="relative lg:col-span-9">
            <span aria-hidden="true" className="absolute -top-10 -left-2 font-serif text-[9rem] leading-none text-sand/30 sm:-top-16 sm:text-[13rem]">
              “
            </span>
            <div className="relative min-h-[17rem] sm:min-h-[19rem]" aria-live="polite">
              <AnimatePresence mode="wait">
                <motion.figure
                  key={i}
                  initial={reduce ? false : { opacity: 0, y: 30, filter: 'blur(6px)' }}
                  animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  exit={{ opacity: 0, y: -20, filter: 'blur(6px)' }}
                  transition={{ duration: 0.8, ease: EASE }}
                >
                  <blockquote className="font-serif text-[clamp(1.9rem,4.4vw,4rem)] leading-[1.08] italic">{q.quote}</blockquote>
                  <figcaption className="mt-8 flex items-center gap-4 text-sm tracking-[0.14em] uppercase">
                    <span className="h-px w-8 bg-sand" aria-hidden="true" />
                    <span className="font-semibold">{q.name}</span>
                    <span className="text-bone/50">Iscritt{q.name.endsWith('a') ? 'a' : 'o'} a {q.place}</span>
                  </figcaption>
                </motion.figure>
              </AnimatePresence>
            </div>
            <div className="mt-10 flex gap-2" role="group" aria-label="Scegli una testimonianza">
              {TESTIMONIALS.map((t, k) => (
                <button
                  key={t.name}
                  type="button"
                  aria-pressed={k === i}
                  aria-label={`Testimonianza di ${t.name}`}
                  onClick={() => setI(k)}
                  className="group py-3"
                >
                  <span className={`block h-[3px] transition-all duration-500 ${k === i ? 'w-12 bg-sand' : 'w-6 bg-bone/25 group-hover:bg-bone/50'}`} />
                </button>
              ))}
            </div>
          </div>
          <FadeIn className="lg:col-span-3" delay={0.1}>
            <ImageReveal className="aspect-[3/4] max-w-[14rem] lg:ml-auto">
              <Img
                name="formen-magazine"
                widths={[400]}
                width={400}
                height={533}
                alt="Copertina di For Men Magazine, aprile 2015: le 150 migliori palestre d'Italia"
                className="h-full w-full object-cover"
              />
            </ImageReveal>
            <p className="mt-4 text-xs leading-relaxed text-bone/50 lg:text-right">
              For Men Magazine, aprile 2015: Four Fitness tra le 150 migliori palestre d’Italia.
            </p>
          </FadeIn>
        </div>

        <ul className="mt-20 grid gap-px overflow-hidden border border-line bg-line md:grid-cols-3">
          {PROOF.map((p, k) => (
            <FadeIn key={p.k} as="li" delay={k * 0.08} className="bg-ink-2 p-8">
              <p className="display text-5xl text-sand">{p.k}</p>
              <p className="mt-6 text-lg font-semibold">{p.v}</p>
              <p className="mt-1 text-sm text-bone/55">{p.s}</p>
            </FadeIn>
          ))}
        </ul>
      </div>
    </section>
  )
}
