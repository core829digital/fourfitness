import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { Button } from '../components/ui/Button'
import { Img } from '../components/ui/Img'
import { FadeIn, RevealLines } from '../components/ui/Reveal'
import { OFF_SEASON } from '../data/site'

export function OffSeason() {
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], reduce ? ['0%', '0%'] : ['-12%', '12%'])
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], reduce ? [1, 1, 1] : [1.2, 1.05, 1.2])

  return (
    <section ref={ref} className="relative isolate overflow-hidden py-28 sm:py-40" aria-labelledby="offseason-title">
      <motion.div className="absolute inset-0 -z-10 grain" style={{ y, scale }} aria-hidden="true">
        <Img
          name="club-functional"
          widths={[1024]}
          width={1024}
          height={682}
          alt=""
          className="h-full w-full object-cover opacity-45 grayscale"
        />
      </motion.div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-ink via-ink/70 to-ink" aria-hidden="true" />

      <div className="container-x">
        <FadeIn className="mb-6 flex items-center gap-4">
          <span className="font-serif text-lg text-mute italic">06</span>
          <span className="h-px w-10 bg-sand/60" aria-hidden="true" />
          <span className="eyebrow">Preparazione atletica</span>
        </FadeIn>
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <RevealLines
            id="offseason-title"
            lines={['The Off', 'Season.']}
            className="display text-[clamp(4rem,13vw,12rem)] lg:col-span-8"
          />
          <FadeIn delay={0.15} className="lg:col-span-4 lg:pb-6">
            <p className="text-lg leading-relaxed text-bone/75">
              L’élite della preparazione atletica. Il protocollo scelto dagli atleti professionisti, ideato da chi il calcio
              l’ha giocato ai massimi livelli. Sfrutta il fuori stagione per trasformare il potenziale in potenza pura.
            </p>
          </FadeIn>
        </div>

        <ul className="mt-16 grid gap-px overflow-hidden border border-line bg-line sm:mt-20 md:grid-cols-3">
          {OFF_SEASON.map((o, i) => (
            <FadeIn key={o.title} as="li" delay={i * 0.1} className="group bg-ink/85 p-8 backdrop-blur-sm transition-colors duration-500 hover:bg-ink-3/90 sm:p-10">
              <span className="display text-5xl text-sand">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="mt-10 text-2xl font-semibold">{o.title}</h3>
              <p className="mt-3 leading-relaxed text-bone/65">{o.text}</p>
            </FadeIn>
          ))}
        </ul>

        <FadeIn className="mt-12 flex flex-wrap items-center gap-5">
          <Button href="#contatti">Richiedi l’accesso al programma</Button>
          <p className="text-sm text-bone/55">Small group · Posti strettamente limitati</p>
        </FadeIn>
      </div>
    </section>
  )
}
