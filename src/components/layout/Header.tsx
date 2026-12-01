import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion'
import { useEffect, useState } from 'react'
import { LOCATIONS, NAV } from '../../data/site'
import { EASE } from '../../lib/motion'
import { lenis } from '../../hooks/useLenis'
import { LogoLockup } from '../brand/Logo'
import { Button } from '../ui/Button'

export function Header() {
  const { scrollY } = useScroll()
  const [hidden, setHidden] = useState(false)
  const [solid, setSolid] = useState(false)
  const [open, setOpen] = useState(false)

  useMotionValueEvent(scrollY, 'change', (y) => {
    const prev = scrollY.getPrevious() ?? 0
    setSolid(y > 40)
    setHidden(y > prev && y > 420 && !open)
  })

  useEffect(() => {
    if (open) lenis.stop()
    else lenis.start()
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <>
      <motion.header
        className="fixed inset-x-0 top-0 z-50"
        animate={{ y: hidden ? '-100%' : '0%' }}
        transition={{ duration: 0.5, ease: EASE }}
      >
        <div
          className={`transition-[background-color,backdrop-filter,border-color] duration-500 ${
            solid || open ? 'border-b border-line bg-ink/80 backdrop-blur-xl' : 'border-b border-transparent'
          }`}
        >
          <nav className="container-x flex h-[72px] items-center justify-between" aria-label="Principale">
            <a href="#top" className="text-bone" aria-label="Palestre Four Fitness — torna all'inizio">
              <LogoLockup />
            </a>

            <ul className="hidden items-center gap-8 lg:flex">
              {NAV.map((n) => (
                <li key={n.href}>
                  <a
                    href={n.href}
                    className="group relative text-[0.78rem] font-medium tracking-[0.14em] text-bone/75 uppercase transition-colors hover:text-bone"
                  >
                    {n.label}
                    <span className="absolute -bottom-1.5 left-0 h-px w-full origin-right scale-x-0 bg-sand transition-transform duration-500 group-hover:origin-left group-hover:scale-x-100" />
                  </a>
                </li>
              ))}
            </ul>

            <div className="flex items-center gap-3">
              <a
                href={LOCATIONS[0].phoneHref}
                className="hidden text-[0.78rem] font-medium tracking-[0.1em] text-bone/75 transition-colors hover:text-sand xl:block"
              >
                {LOCATIONS[0].phone}
              </a>
              <span className="hidden sm:block">
                <Button href="#contatti" className="!py-3" arrow={false}>
                  Prenota la Prima Visita
                </Button>
              </span>
              <button
                type="button"
                onClick={() => setOpen((v) => !v)}
                className="relative grid h-11 w-11 place-items-center rounded-full border border-line lg:hidden"
                aria-expanded={open}
                aria-controls="mobile-menu"
                aria-label={open ? 'Chiudi il menu' : 'Apri il menu'}
              >
                <span
                  className={`absolute h-px w-5 bg-bone transition-transform duration-500 ${open ? 'rotate-45' : '-translate-y-1'}`}
                />
                <span
                  className={`absolute h-px w-5 bg-bone transition-transform duration-500 ${open ? '-rotate-45' : 'translate-y-1'}`}
                />
              </button>
            </div>
          </nav>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="fixed inset-0 z-40 flex flex-col bg-ink pt-[72px] lg:hidden"
            initial={{ clipPath: 'inset(0% 0% 100% 0%)' }}
            animate={{ clipPath: 'inset(0% 0% 0% 0%)' }}
            exit={{ clipPath: 'inset(0% 0% 100% 0%)' }}
            transition={{ duration: 0.7, ease: EASE }}
          >
            <ul className="container-x flex flex-1 flex-col justify-center gap-2">
              {NAV.map((n, i) => (
                <li key={n.href} className="overflow-hidden">
                  <motion.a
                    href={n.href}
                    onClick={() => setOpen(false)}
                    className="display block py-1 text-[clamp(2.75rem,13vw,4.5rem)] text-bone"
                    initial={{ y: '100%' }}
                    animate={{ y: '0%' }}
                    transition={{ duration: 0.8, delay: 0.15 + i * 0.06, ease: EASE }}
                  >
                    {n.label}
                  </motion.a>
                </li>
              ))}
            </ul>
            <motion.div
              className="container-x grid gap-3 border-t border-line py-8 text-sm text-bone/70"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              {LOCATIONS.map((l) => (
                <a key={l.id} href={l.phoneHref} className="flex justify-between">
                  <span>{l.city}</span>
                  <span className="text-sand">{l.phone}</span>
                </a>
              ))}
              <Button href="#contatti" className="mt-3 w-full" onClick={() => setOpen(false)}>
                Prenota la Prima Visita
              </Button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
