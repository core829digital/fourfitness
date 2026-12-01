import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { Img } from '../components/ui/Img'
import { FadeIn, ImageReveal, RevealLines } from '../components/ui/Reveal'

const SHOTS = [
  { name: 'community-piazza', alt: 'Street Workout in piazza a Castiglion Fiorentino' },
  { name: 'community-chiostro', alt: 'Allenamento di gruppo in un chiostro' },
  { name: 'community-torre', alt: 'La community Four Fitness sotto la torre del Cassero' },
]

/** Community: eventi all'aperto nei luoghi simbolo del territorio. */
export function Community() {
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], reduce ? ['0%', '0%'] : ['-10%', '10%'])

  return (
    <section ref={ref} className="relative bg-ink py-24 sm:py-36" aria-labelledby="community-title">
      <div className="container-x">
        <div className="relative aspect-[4/5] overflow-hidden grain sm:aspect-[16/9]">
          <motion.div style={{ y }} className="absolute inset-[-12%_0]">
            <Img
              name="community-castello"
              widths={[960, 1280]}
              width={1280}
              height={853}
              alt="Oltre cento persone della community Four Fitness durante lo Street Workout al castello"
              className="photo-grade h-full w-full object-cover"
            />
          </motion.div>
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-ink/10" />
          <div className="absolute inset-x-0 bottom-0 p-6 sm:p-12">
            <FadeIn className="eyebrow mb-5">10 — Community</FadeIn>
            <RevealLines
              id="community-title"
              lines={['Non solo fitness.', <span key="accent" className="serif-accent text-sand">Uno stile di vita.</span>]}
              className="display text-[clamp(2.6rem,7vw,6.5rem)]"
            />
          </div>
        </div>

        <div className="mt-4 grid grid-cols-3 gap-2 sm:gap-4">
          {SHOTS.map((s, i) => (
            <ImageReveal key={s.name} delay={i * 0.1} className="aspect-[4/3]">
              <Img name={s.name} widths={[800]} width={800} height={533} alt={s.alt} className="photo-grade h-full w-full object-cover" />
            </ImageReveal>
          ))}
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          <FadeIn>
            <p className="max-w-lg text-lg leading-relaxed text-bone/70">
              Street Workout tra le piazze e i chiostri della Valdichiana, yoga all’aperto, serate a tema, eventi solidali: in
              Four Fitness ci si allena insieme e si celebrano i successi, grandi e piccoli.
            </p>
          </FadeIn>
          <FadeIn delay={0.1} className="self-end text-xs text-bone/40 sm:text-right">
            Foto eventi © LeoBottiFoto
          </FadeIn>
        </div>
      </div>
    </section>
  )
}
