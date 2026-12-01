import type { Transition, Variants } from 'framer-motion'

/** Easing firma del progetto: partenza decisa, atterraggio morbido. */
export const EASE = [0.22, 1, 0.36, 1] as const
export const EASE_IN_OUT = [0.65, 0, 0.35, 1] as const

export const t = (duration = 0.9, delay = 0): Transition => ({ duration, delay, ease: EASE })

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: t(0.9) },
}

export const stagger = (staggerChildren = 0.08, delayChildren = 0): Variants => ({
  hidden: {},
  show: { transition: { staggerChildren, delayChildren } },
})

/** Viewport standard: anima una sola volta, poco prima che l'elemento entri. */
export const VIEWPORT = { once: true, margin: '0px 0px -12% 0px' } as const
