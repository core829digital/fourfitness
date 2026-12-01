import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
  wrap,
} from 'framer-motion'
import { useRef } from 'react'

const WORDS = ['Forza', 'Mobilità', 'Mindset', 'Reformer Pilates', 'Personal Trainer', 'Mental Coach', 'Dietista', 'Osteopata', 'Technogym']

/** Nastro tipografico: la velocità e la direzione seguono lo scroll. */
export function Marquee() {
  const reduce = useReducedMotion()
  const base = useMotionValue(0)
  const { scrollY } = useScroll()
  const velocity = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 400 })
  const factor = useTransform(velocity, [0, 1000], [0, 4], { clamp: false })
  const dir = useRef(1)
  const x = useTransform(base, (v) => `${wrap(-50, 0, v)}%`)

  useAnimationFrame((_, delta) => {
    if (reduce) return
    let move = dir.current * -1.6 * (delta / 1000)
    const f = factor.get()
    if (f < 0) dir.current = -1
    else if (f > 0) dir.current = 1
    move += dir.current * -1.6 * (delta / 1000) * Math.abs(f)
    base.set(base.get() + move)
  })

  const row = (
    <div className="flex shrink-0 items-center">
      {WORDS.map((w) => (
        <span key={w} className="flex items-center">
          <span className="display px-6 text-[clamp(2.5rem,6vw,5.5rem)] whitespace-nowrap text-ink sm:px-10">{w}</span>
          <svg viewBox="0 0 10 10" className="h-3 w-3 shrink-0 text-ink/70 sm:h-4 sm:w-4" aria-hidden="true">
            <rect x="1" y="1" width="8" height="8" fill="none" stroke="currentColor" strokeWidth="1.6" />
          </svg>
        </span>
      ))}
    </div>
  )

  return (
    <div className="relative overflow-hidden bg-sand py-5 sm:py-7" aria-label={WORDS.join(', ')} role="img">
      <motion.div className="flex w-max" style={{ x }} aria-hidden="true">
        {row}
        {row}
      </motion.div>
    </div>
  )
}
