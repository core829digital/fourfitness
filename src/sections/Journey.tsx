import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { useRef, useState } from 'react'
import { Img } from '../components/ui/Img'
import { FadeIn } from '../components/ui/Reveal'
import { SectionHead } from '../components/ui/SectionHead'
import { JOURNEY } from '../data/site'
import { EASE } from '../lib/motion'

/** Il percorso in quattro corsie, come le linee numerate all'ingresso del club. */
export function Journey() {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const [active, setActive] = useState(0)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.6', 'end 0.6'] })
  const bar = useTransform(scrollYProgress, [0, 1], [0, 1])

  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    setActive(Math.min(JOURNEY.length - 1, Math.max(0, Math.floor(v * JOURNEY.length))))
  })

  return (
    <section className="relative bg-ink-2 py-24 sm:py-36" aria-labelledby="percorso-title">
      <div className="container-x">
        <SectionHead
          id="percorso-title"
          index="02"
          eyebrow="Il tuo percorso"
          title={['Si parte', 'dalla corsia', <span key="accent" className="serif-accent text-sand">giusta.</span>]}
          intro="Chi prenota una Prima Visita si innamora a prima vista del nostro approccio. Da lì, quattro tappe chiare verso il risultato."
        />

        <div ref={ref} className="relative mt-16 grid gap-10 sm:mt-24 lg:grid-cols-12 lg:gap-16">
          {/* Colonna sticky con la foto reale delle corsie 1-2-3 */}
          <div className="lg:col-span-5">
            <div className="relative overflow-hidden lg:sticky lg:top-28">
              <div className="relative aspect-[4/5] overflow-hidden grain sm:aspect-[16/11] lg:aspect-[4/5]">
                <motion.div
                  className="h-full w-full"
                  animate={reduce ? undefined : { scale: 1 + active * 0.05 }}
                  transition={{ duration: 1.2, ease: EASE }}
                >
                  <Img
                    name="club-corsie"
                    widths={[1024]}
                    width={1024}
                    height={682}
                    alt="Le corsie numerate all'ingresso della palestra Four Fitness di Arezzo"
                    className="photo-grade h-full w-full object-cover"
                  />
                </motion.div>
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-6 sm:p-8">
                  <div className="relative h-[clamp(5rem,12vw,9rem)] overflow-hidden">
                    <AnimatePresence mode="popLayout" initial={false}>
                      <motion.span
                        key={active}
                        className="display block text-[clamp(5rem,12vw,9rem)] text-sand"
                        initial={reduce ? false : { y: '100%' }}
                        animate={{ y: '0%' }}
                        exit={{ y: '-100%' }}
                        transition={{ duration: 0.7, ease: EASE }}
                      >
                        {JOURNEY[active].n}
                      </motion.span>
                    </AnimatePresence>
                  </div>
                  <span className="mb-3 text-xs tracking-[0.2em] text-bone/60 uppercase">/ 04</span>
                </div>
              </div>
            </div>
          </div>

          <ol className="relative lg:col-span-7">
            <span className="absolute top-0 left-0 h-full w-px bg-line" aria-hidden="true" />
            <motion.span
              className="absolute top-0 left-0 h-full w-px origin-top bg-sand"
              style={{ scaleY: bar }}
              aria-hidden="true"
            />
            {JOURNEY.map((step, i) => (
              <li key={step.n} className="relative pb-14 pl-8 last:pb-0 sm:pl-14 lg:min-h-[46vh]">
                <span
                  aria-hidden="true"
                  className={`absolute top-2 -left-[5px] h-[11px] w-[11px] border transition-colors duration-500 ${
                    i <= active ? 'border-sand bg-sand' : 'border-bone/40 bg-ink-2'
                  }`}
                />
                <FadeIn>
                  <p className="font-serif text-lg text-mute italic">Fase {step.n}</p>
                  <h3
                    className={`display mt-3 text-[clamp(2.5rem,5vw,4.5rem)] transition-colors duration-500 ${
                      i === active ? 'text-bone' : 'text-bone/45'
                    }`}
                  >
                    {step.title}
                  </h3>
                  <p className="mt-5 max-w-lg text-base leading-relaxed text-bone/70 sm:text-lg">{step.text}</p>
                </FadeIn>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
