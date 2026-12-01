import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion'
import { useState } from 'react'
import { LOCATIONS } from '../../data/site'
import { EASE } from '../../lib/motion'

/** Barra azioni fissa su mobile: compare dopo l'hero, sparisce sul form. */
export function MobileCTA() {
  const { scrollY } = useScroll()
  const [visible, setVisible] = useState(false)

  useMotionValueEvent(scrollY, 'change', (y) => {
    const form = document.getElementById('contatti')
    const formTop = form ? form.getBoundingClientRect().top : Infinity
    setVisible(y > window.innerHeight * 0.8 && formTop > window.innerHeight * 0.6)
  })

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-x-3 bottom-3 z-40 flex gap-2 rounded-full border border-line bg-ink/85 p-1.5 backdrop-blur-xl sm:hidden"
          style={{ marginBottom: 'env(safe-area-inset-bottom)' }}
          initial={{ y: 90, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 90, opacity: 0 }}
          transition={{ duration: 0.5, ease: EASE }}
        >
          <a
            href={LOCATIONS[0].phoneHref}
            className="grid h-12 flex-1 place-items-center rounded-full border border-line text-[0.75rem] font-semibold tracking-[0.12em] uppercase"
          >
            Chiama
          </a>
          <a
            href="#contatti"
            className="grid h-12 flex-[2] place-items-center rounded-full bg-sand text-[0.75rem] font-semibold tracking-[0.12em] text-ink uppercase"
          >
            Prenota la Prima Visita
          </a>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
