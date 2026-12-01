import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion'
import type { ReactNode, MouseEvent } from 'react'
import { useRef } from 'react'

type Variant = 'primary' | 'ghost' | 'light'

type Props = {
  href: string
  children: ReactNode
  variant?: Variant
  className?: string
  external?: boolean
  arrow?: boolean
  onClick?: () => void
}

const styles: Record<Variant, string> = {
  primary: 'bg-sand text-ink',
  ghost: 'border border-line text-bone hover:border-bone/40',
  light: 'bg-bone text-ink',
}

/** CTA magnetica con riempimento a scorrimento. */
export function Button({ href, children, variant = 'primary', className = '', external, arrow = true, onClick }: Props) {
  const ref = useRef<HTMLAnchorElement>(null)
  const reduce = useReducedMotion()
  const x = useSpring(useMotionValue(0), { stiffness: 220, damping: 18, mass: 0.4 })
  const y = useSpring(useMotionValue(0), { stiffness: 220, damping: 18, mass: 0.4 })

  const onMove = (e: MouseEvent) => {
    if (reduce || !ref.current) return
    const r = ref.current.getBoundingClientRect()
    x.set((e.clientX - (r.left + r.width / 2)) * 0.18)
    y.set((e.clientY - (r.top + r.height / 2)) * 0.28)
  }
  const reset = () => {
    x.set(0)
    y.set(0)
  }

  return (
    <motion.a
      ref={ref}
      href={href}
      onClick={onClick}
      onMouseMove={onMove}
      onMouseLeave={reset}
      style={{ x, y }}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      className={`group relative inline-flex items-center justify-center gap-3 overflow-hidden rounded-full px-6 py-3.5 text-[0.8rem] font-semibold tracking-[0.12em] uppercase transition-colors duration-300 sm:px-7 sm:py-4 ${styles[variant]} ${className}`}
    >
      <span
        aria-hidden="true"
        className={`absolute inset-0 translate-y-full rounded-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0 ${
          variant === 'ghost' ? 'bg-bone' : 'bg-ink'
        }`}
      />
      <span
        className={`relative z-10 transition-colors duration-500 ${
          variant === 'ghost' ? 'group-hover:text-ink' : 'group-hover:text-bone'
        }`}
      >
        {children}
      </span>
      {arrow && (
        <span
          aria-hidden="true"
          className={`relative z-10 inline-block transition-[transform,color] duration-500 group-hover:translate-x-1 ${
            variant === 'ghost' ? 'group-hover:text-ink' : 'group-hover:text-sand'
          }`}
        >
          →
        </span>
      )}
    </motion.a>
  )
}
