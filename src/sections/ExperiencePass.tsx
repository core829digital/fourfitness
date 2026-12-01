import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion'
import type { MouseEvent } from 'react'
import { LOGO } from '../components/brand/logoPaths'
import { Button } from '../components/ui/Button'
import { FadeIn, RevealLines } from '../components/ui/Reveal'
import { EXPERIENCE_PASS } from '../data/site'
import { EASE, VIEWPORT } from '../lib/motion'

/** Il "pass" fisico: tessera che reagisce al puntatore in 3D. */
function PassCard() {
  const reduce = useReducedMotion()
  const mx = useMotionValue(0.5)
  const my = useMotionValue(0.5)
  const rx = useSpring(useTransform(my, [0, 1], [10, -10]), { stiffness: 140, damping: 16 })
  const ry = useSpring(useTransform(mx, [0, 1], [-14, 14]), { stiffness: 140, damping: 16 })
  const glareX = useTransform(mx, [0, 1], ['0%', '100%'])

  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    if (reduce) return
    const r = e.currentTarget.getBoundingClientRect()
    mx.set((e.clientX - r.left) / r.width)
    my.set((e.clientY - r.top) / r.height)
  }
  const reset = () => {
    mx.set(0.5)
    my.set(0.5)
  }

  return (
    <div className="[perspective:1200px]" onMouseMove={onMove} onMouseLeave={reset}>
      <motion.div
        style={{ rotateX: rx, rotateY: ry, transformStyle: 'preserve-3d' }}
        initial={reduce ? false : { opacity: 0, rotateZ: -8, y: 60 }}
        whileInView={{ opacity: 1, rotateZ: -4, y: 0 }}
        viewport={VIEWPORT}
        transition={{ duration: 1.2, ease: EASE }}
        className="relative mx-auto aspect-[1.586/1] w-full max-w-md overflow-hidden rounded-2xl border border-sand/40 bg-gradient-to-br from-ink-3 via-ink-2 to-ink p-6 shadow-[0_40px_80px_-30px_rgba(217,178,122,0.35)] sm:p-8"
      >
        <motion.span
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-bone/10 to-transparent"
          style={{ left: glareX, x: '-50%' }}
        />
        <div className="flex h-full flex-col justify-between">
          <div className="flex items-start justify-between">
            <svg viewBox="0 0 100 100" className="h-12 w-12 text-bone" fill="currentColor" aria-hidden="true">
              {LOGO.mono.map((c, i) => (
                <g key={c.ch}>
                  <rect
                    x={c.x + 2}
                    y={c.y + 2}
                    width={LOGO.square - 4}
                    height={LOGO.square - 4}
                    fill="none"
                    stroke={i === 0 ? 'var(--color-sand)' : 'currentColor'}
                    strokeWidth={4}
                  />
                  <path d={c.d} />
                </g>
              ))}
            </svg>
            <span className="text-[0.62rem] font-semibold tracking-[0.24em] text-sand uppercase">Stagione 2026/27</span>
          </div>
          <div>
            <p className="font-serif text-sm tracking-[0.3em] text-bone/60 uppercase">Protocollo</p>
            <p className="display mt-1 text-[clamp(2.4rem,7vw,3.6rem)] text-bone">Experience Pass</p>
            <div className="mt-4 flex items-center justify-between border-t border-dashed border-bone/20 pt-4 text-[0.65rem] tracking-[0.2em] text-bone/60 uppercase">
              <span>Accesso prioritario</span>
              <span className="text-sand">N° chiuso</span>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  )
}

export function ExperiencePass() {
  return (
    <section className="relative overflow-hidden bg-ink py-24 sm:py-36" aria-labelledby="pass-title">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-[60rem] w-[60rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(217,178,122,0.10),transparent_60%)]"
      />
      <div className="container-x relative grid items-center gap-16 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <FadeIn className="mb-6 flex items-center gap-4">
            <span className="font-serif text-lg text-mute italic">04</span>
            <span className="h-px w-10 bg-sand/60" aria-hidden="true" />
            <span className="eyebrow">Campagna abbonamenti 2026/2027</span>
          </FadeIn>
          <RevealLines
            id="pass-title"
            lines={['Investi nella', 'tua longevità.', <span key="accent" className="serif-accent text-sand">Blocca il prezzo.</span>]}
            className="display text-[clamp(2.9rem,6.6vw,6rem)]"
          />
          <FadeIn delay={0.1}>
            <p className="mt-8 max-w-lg text-lg leading-relaxed text-bone/70">
              Non accettiamo accessi indiscriminati: ogni nuovo iscritto inizia con un colloquio privato di mappatura — storia
              fisica, impegni, obiettivi di salute. Richiedendo informazioni ottieni l’accesso prioritario a:
            </p>
          </FadeIn>

          <ol className="mt-10 space-y-px">
            {EXPERIENCE_PASS.map((item, i) => (
              <FadeIn key={item.title} as="li" delay={0.08 * i} className="flex gap-6 border-t border-line py-6 last:border-b">
                <span className="display text-3xl text-sand">{String(i + 1).padStart(2, '0')}</span>
                <div>
                  <p className="text-lg font-semibold">{item.title}</p>
                  <p className="mt-1 text-bone/60">{item.detail}</p>
                </div>
              </FadeIn>
            ))}
          </ol>

          <FadeIn className="mt-10 flex flex-wrap items-center gap-5">
            <Button href="#contatti">Richiedi l’Experience Pass</Button>
            <p className="max-w-[16rem] text-sm text-bone/50">Posti a numero chiuso. Info e condizioni presso i nostri centri.</p>
          </FadeIn>
        </div>
        <div className="lg:col-span-6">
          <PassCard />
        </div>
      </div>
    </section>
  )
}
