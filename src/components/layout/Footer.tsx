import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion'
import { useRef } from 'react'
import { BRAND, LOCATIONS, NAV } from '../../data/site'
import { Logo } from '../brand/Logo'

const YEAR = new Date().getFullYear()

export function Footer() {
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end end'] })
  const y = useTransform(scrollYProgress, [0, 1], reduce ? ['0%', '0%'] : ['-35%', '0%'])

  return (
    <footer ref={ref} className="relative overflow-hidden border-t border-line bg-ink-2 pt-20 pb-28 sm:pb-12">
      <div className="container-x grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Logo className="h-28 w-auto text-bone" />
          <p className="mt-6 max-w-xs font-serif text-xl leading-snug text-bone/80 italic">
            “{BRAND.motto}.”
          </p>
        </div>

        <nav className="grid grid-cols-2 gap-10 text-sm sm:grid-cols-3 lg:col-span-8" aria-label="Piè di pagina">
          <div>
            <p className="eyebrow mb-5">Esplora</p>
            <ul className="space-y-3 text-bone/70">
              {NAV.map((n) => (
                <li key={n.href}>
                  <a href={n.href} className="transition-colors hover:text-bone">
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          {LOCATIONS.map((l) => (
            <div key={l.id}>
              <p className="eyebrow mb-5">{l.city}</p>
              <address className="space-y-1.5 text-bone/70 not-italic">
                <p>{l.street}</p>
                <p>{l.venue}</p>
                <p>{l.cap}</p>
                <a href={l.phoneHref} className="mt-3 block text-bone transition-colors hover:text-sand">
                  {l.phone}
                </a>
              </address>
            </div>
          ))}
        </nav>
      </div>

      <div className="container-x mt-16 flex flex-col gap-4 border-t border-line pt-8 text-xs text-mute sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {YEAR} {BRAND.name} · {BRAND.legal}
        </p>
        <div className="flex flex-wrap gap-6">
          <a href={`mailto:${BRAND.email}`} className="hover:text-bone">
            {BRAND.email}
          </a>
          <a href={BRAND.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-bone">
            Instagram
          </a>
          <a href={BRAND.facebook} target="_blank" rel="noopener noreferrer" className="hover:text-bone">
            Facebook
          </a>
          <a href={BRAND.privacyUrl} target="_blank" rel="noopener noreferrer" className="hover:text-bone">
            Privacy policy
          </a>
        </div>
      </div>

      <motion.p
        style={{ y }}
        aria-hidden="true"
        className="display pointer-events-none mt-12 text-center text-[clamp(4rem,19vw,19rem)] leading-[0.8] text-bone/[0.04] select-none"
      >
        Four Fitness
      </motion.p>
    </footer>
  )
}
