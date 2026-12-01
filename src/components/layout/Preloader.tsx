import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { EASE_IN_OUT } from '../../lib/motion'
import { lenis } from '../../hooks/useLenis'
import { Logo } from '../brand/Logo'

/** Apertura di marca: le quattro caselle del logo si disegnano, poi il sipario sale. */
export function Preloader({ onDone }: { onDone: () => void }) {
  const reduce = useReducedMotion()
  const [show, setShow] = useState(!reduce)

  useEffect(() => {
    if (reduce) {
      onDone()
      return
    }
    lenis.stop()
    document.documentElement.style.overflow = 'hidden'
    const id = window.setTimeout(() => setShow(false), 1750)
    return () => window.clearTimeout(id)
  }, [reduce, onDone])

  return (
    <AnimatePresence
      onExitComplete={() => {
        document.documentElement.style.overflow = ''
        lenis.start()
        onDone()
      }}
    >
      {show && (
        <motion.div
          key="preloader"
          className="fixed inset-0 z-[100] grid place-items-center bg-ink text-bone"
          exit={{ clipPath: 'inset(0% 0% 100% 0%)' }}
          initial={{ clipPath: 'inset(0% 0% 0% 0%)' }}
          transition={{ duration: 0.95, ease: EASE_IN_OUT }}
          aria-hidden="true"
        >
          <motion.div exit={{ y: -40, opacity: 0 }} transition={{ duration: 0.6, ease: EASE_IN_OUT }}>
            <Logo animate className="h-36 w-auto sm:h-44" />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
