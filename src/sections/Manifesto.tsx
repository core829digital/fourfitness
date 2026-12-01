import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'framer-motion'
import { useRef } from 'react'
import { FadeIn } from '../components/ui/Reveal'

const TEXT =
  'Non solo una palestra. Un luogo dove sei seguito, ascoltato e misurato — dove il corpo di oggi costruisce la tua autonomia di domani.'
const ACCENT = new Set(['seguito,', 'ascoltato', 'misurato', 'autonomia'])

function Word({ children, progress, range }: { children: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.14, 1])
  const accent = ACCENT.has(children)
  return (
    <span className="relative mr-[0.25em] inline-block">
      <motion.span style={{ opacity }} className={accent ? 'serif-accent text-sand' : undefined}>
        {children}
      </motion.span>
    </span>
  )
}

/** Manifesto: le parole si accendono man mano che si scorre. */
export function Manifesto() {
  const ref = useRef<HTMLParagraphElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.45'] })
  const words = TEXT.split(' ')

  return (
    <section className="relative bg-ink py-28 sm:py-40" aria-label="Manifesto">
      <div className="container-x">
        <FadeIn className="mb-10 flex items-center gap-4">
          <span className="eyebrow">Il nostro manifesto</span>
          <span className="h-px flex-1 bg-line" aria-hidden="true" />
        </FadeIn>
        <p ref={ref} className="max-w-6xl text-[clamp(1.9rem,4.6vw,4.25rem)] leading-[1.08] font-medium tracking-[-0.02em]">
          {reduce
            ? TEXT
            : words.map((w, i) => (
                <Word key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>
                  {w}
                </Word>
              ))}
        </p>
      </div>
    </section>
  )
}
