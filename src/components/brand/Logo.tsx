import { motion, useReducedMotion } from 'framer-motion'
import { EASE } from '../../lib/motion'
import { LOGO } from './logoPaths'

type Props = {
  className?: string
  /** Disegna le cornici e fa comparire le lettere all'ingresso */
  animate?: boolean
  title?: string
}

/** Logo impilato fedele all'originale: PALESTRE / griglia F O u R / FITNESS. */
export function Logo({ className, animate = false, title = 'Palestre Four Fitness' }: Props) {
  const reduce = useReducedMotion()
  const play = animate && !reduce
  const s = LOGO.stroke
  return (
    <svg
      viewBox={`0 0 ${LOGO.width} ${LOGO.height}`}
      className={className}
      role="img"
      aria-label={title}
      fill="currentColor"
    >
      <title>{title}</title>
      <motion.path
        d={LOGO.palestre}
        initial={play ? { opacity: 0, y: -4 } : false}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.7, ease: EASE }}
      />
      {LOGO.cells.map((c, i) => (
        <g key={c.ch}>
          <motion.rect
            x={c.x + s / 2}
            y={c.y + s / 2}
            width={LOGO.square - s}
            height={LOGO.square - s}
            fill="none"
            stroke={i === 0 ? 'var(--color-sand)' : 'currentColor'}
            strokeWidth={s}
            initial={play ? { pathLength: 0 } : false}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.9, delay: 0.08 * i, ease: EASE }}
          />
          <motion.path
            d={c.d}
            initial={play ? { opacity: 0, scale: 0.8 } : false}
            animate={{ opacity: 1, scale: 1 }}
            style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
            transition={{ duration: 0.7, delay: 0.45 + 0.07 * i, ease: EASE }}
          />
        </g>
      ))}
      <motion.path
        d={LOGO.fitness}
        initial={play ? { opacity: 0, y: 4 } : false}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.75, ease: EASE }}
      />
    </svg>
  )
}

/** Lockup orizzontale per l'header: monogramma + wordmark testuale. */
export function LogoLockup({ className }: { className?: string }) {
  const s = LOGO.stroke
  return (
    <span className={`inline-flex items-center gap-3 ${className ?? ''}`}>
      <svg viewBox="0 0 100 100" className="h-9 w-9 shrink-0" aria-hidden="true" fill="currentColor">
        {LOGO.mono.map((c, i) => (
          <g key={c.ch}>
            <rect
              x={c.x + s / 2}
              y={c.y + s / 2}
              width={LOGO.square - s}
              height={LOGO.square - s}
              fill="none"
              stroke={i === 0 ? 'var(--color-sand)' : 'currentColor'}
              strokeWidth={s * 1.3}
            />
            <path d={c.d} />
          </g>
        ))}
      </svg>
      <span className="flex flex-col font-serif leading-none tracking-[0.28em]">
        <span className="text-[0.62rem] font-semibold">PALESTRE</span>
        <span className="mt-1 text-[0.95rem] font-semibold tracking-[0.2em]">FOUR FITNESS</span>
      </span>
    </span>
  )
}
