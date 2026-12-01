import { motion, useReducedMotion } from 'framer-motion'
import type { ReactNode } from 'react'
import { EASE, VIEWPORT } from '../../lib/motion'

type LinesProps = {
  lines: ReactNode[]
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'div'
  className?: string
  lineClassName?: string
  delay?: number
  /** Anima al mount invece che all'ingresso in viewport */
  immediate?: boolean
  id?: string
}

/**
 * Titolo con righe che emergono da una maschera (effetto tipografico editoriale).
 * Il trigger di visibilità sta sul contenitore: le righe, traslate fuori dalla
 * propria maschera overflow-hidden, non sarebbero mai "visibili" per l'IntersectionObserver.
 */
export function RevealLines({ lines, as = 'h2', className, lineClassName, delay = 0, immediate, id }: LinesProps) {
  const reduce = useReducedMotion()
  const Tag = motion[as]
  const trigger = immediate ? { animate: 'show' } : { whileInView: 'show', viewport: VIEWPORT }
  return (
    <Tag id={id} className={className} initial={reduce ? false : 'hidden'} {...trigger}>
      {lines.map((line, i) => (
        <span key={i} className={`-mt-[0.18em] block overflow-hidden pt-[0.18em] pb-[0.08em] ${lineClassName ?? ''}`}>
          <motion.span
            className="block will-change-transform"
            variants={{
              hidden: { y: '105%' },
              show: { y: '0%', transition: { duration: 1.05, delay: delay + i * 0.09, ease: EASE } },
            }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </Tag>
  )
}

type FadeProps = {
  children: ReactNode
  className?: string
  delay?: number
  y?: number
  as?: 'div' | 'p' | 'li' | 'span'
}

export function FadeIn({ children, className, delay = 0, y = 24, as = 'div' }: FadeProps) {
  const reduce = useReducedMotion()
  const M = motion[as]
  return (
    <M
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT}
      transition={{ duration: 0.9, delay, ease: EASE }}
    >
      {children}
    </M>
  )
}

/** Immagine che si svela con una tendina (clip-path) e leggero zoom-out. */
export function ImageReveal({ children, className, delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const reduce = useReducedMotion()
  return (
    <motion.div
      className={`overflow-hidden ${className ?? ''}`}
      initial={reduce ? false : { clipPath: 'inset(100% 0% 0% 0%)' }}
      whileInView={{ clipPath: 'inset(0% 0% 0% 0%)' }}
      viewport={VIEWPORT}
      transition={{ duration: 1.2, delay, ease: EASE }}
    >
      <motion.div
        className="h-full w-full"
        initial={reduce ? false : { scale: 1.18 }}
        whileInView={{ scale: 1 }}
        viewport={VIEWPORT}
        transition={{ duration: 1.6, delay, ease: EASE }}
      >
        {children}
      </motion.div>
    </motion.div>
  )
}
