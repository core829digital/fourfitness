import { motion, useReducedMotion } from 'framer-motion'
import { LOGO } from '../components/brand/logoPaths'
import { SectionHead } from '../components/ui/SectionHead'
import { PILLARS } from '../data/site'
import { EASE, VIEWPORT } from '../lib/motion'

/** Il metodo FOUR: le quattro caselle del logo diventano i quattro professionisti. */
export function Method() {
  const reduce = useReducedMotion()
  return (
    <section id="metodo" className="relative bg-ink py-24 sm:py-36" aria-labelledby="metodo-title">
      <div className="container-x">
        <SectionHead
          id="metodo-title"
          index="01"
          eyebrow="Il metodo Full Four Fitness"
          title={['Quattro', 'professionisti.', <span key="accent" className="serif-accent text-sand">Un solo obiettivo: tu.</span>]}
          intro="Il nostro nome è il nostro metodo. Ogni casella del logo è un professionista che lavora in team sul tuo percorso: nessun allenamento solitario, nessun programma generico."
        />

        <ul className="mt-16 grid gap-3 sm:mt-24 sm:grid-cols-2 sm:gap-4">
          {PILLARS.map((p, i) => {
            const cell = LOGO.mono[i]
            return (
              <motion.li
                key={p.letter}
                initial={reduce ? false : { opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT}
                transition={{ duration: 1, delay: (i % 2) * 0.12, ease: EASE }}
                className="group relative isolate overflow-hidden border border-line bg-ink-2 p-7 sm:p-10 lg:p-12"
              >
                {/* Cornice che si disegna all'hover, come le caselle del logo */}
                <span
                  aria-hidden="true"
                  className={`absolute inset-0 border-2 transition-[clip-path] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] [clip-path:inset(0_100%_100%_0)] group-hover:[clip-path:inset(0_0_0_0)] ${
                    i === 0 ? 'border-sand' : 'border-bone/60'
                  }`}
                />
                <div className="flex items-start justify-between gap-6">
                  <div>
                    <p className="eyebrow">{p.area}</p>
                    <h3 className="display mt-4 text-[clamp(2.25rem,4.2vw,3.75rem)]">{p.role}</h3>
                  </div>
                  <svg
                    viewBox={`${cell.x} ${cell.y} ${LOGO.square} ${LOGO.square}`}
                    className="h-20 w-20 shrink-0 text-bone transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-rotate-6 group-hover:scale-110 sm:h-28 sm:w-28"
                    aria-hidden="true"
                    fill="currentColor"
                  >
                    <rect
                      x={cell.x + LOGO.stroke / 2}
                      y={cell.y + LOGO.stroke / 2}
                      width={LOGO.square - LOGO.stroke}
                      height={LOGO.square - LOGO.stroke}
                      fill="none"
                      stroke={i === 0 ? 'var(--color-sand)' : 'currentColor'}
                      strokeWidth={LOGO.stroke}
                    />
                    <path d={cell.d} />
                  </svg>
                </div>
                <p className="mt-10 max-w-md text-base leading-relaxed text-bone/70 sm:mt-16 sm:text-lg">{p.text}</p>
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-6 -bottom-16 -z-10 font-serif text-[16rem] leading-none text-bone/[0.03] transition-colors duration-700 group-hover:text-sand/[0.07]"
                >
                  {p.letter}
                </span>
              </motion.li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
