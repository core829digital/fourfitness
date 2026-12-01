import { motion, useReducedMotion } from 'framer-motion'
import { useState } from 'react'
import { SectionHead } from '../components/ui/SectionHead'
import { LOCATIONS } from '../data/site'
import { EASE, VIEWPORT } from '../lib/motion'

export function Locations() {
  const reduce = useReducedMotion()
  const [today] = useState(() => new Date().getDay())

  return (
    <section id="sedi" className="relative bg-ink-2 py-24 sm:py-36" aria-labelledby="sedi-title">
      <div className="container-x">
        <SectionHead
          id="sedi-title"
          index="12"
          eyebrow="Sedi e orari"
          title={['Due club.', <span key="accent" className="serif-accent text-sand">Facili da raggiungere.</span>]}
          intro="Ad Arezzo, nel centro Al Magnifico, e a Castiglion Fiorentino, nel centro Boscatello. Ampi parcheggi gratuiti e orario continuato."
        />

        <div className="mt-16 grid gap-4 sm:mt-24 lg:grid-cols-2">
          {LOCATIONS.map((l, i) => {
            const openToday = l.hours.find((h) => h.d.includes(today))
            return (
              <motion.article
                key={l.id}
                initial={reduce ? false : { opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT}
                transition={{ duration: 1, delay: i * 0.12, ease: EASE }}
                className="flex flex-col border border-line bg-ink p-8 sm:p-12"
              >
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <p className="eyebrow">{l.venue}</p>
                    <h3 className="display mt-4 text-[clamp(2.75rem,5vw,4.5rem)]">{l.city}</h3>
                  </div>
                  <span
                    className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs ${
                      openToday ? 'border-sand/40 text-sand' : 'border-line text-bone/50'
                    }`}
                  >
                    <span className={`h-1.5 w-1.5 rounded-full ${openToday ? 'bg-sand' : 'bg-bone/40'}`} aria-hidden="true" />
                    {openToday ? `Oggi ${openToday.time}` : 'Oggi chiuso'}
                  </span>
                </div>
                <p className="mt-3 text-sm text-bone/60">{l.highlight}</p>

                <address className="mt-10 grid gap-1 text-bone/80 not-italic">
                  <span>{l.street}</span>
                  <span>{l.cap}</span>
                </address>

                <table className="mt-8 w-full text-sm">
                  <caption className="sr-only">Orari di apertura {l.city}</caption>
                  <tbody>
                    {l.hours.map((h) => {
                      const isToday = h.d.includes(today)
                      return (
                        <tr key={h.days} className="border-t border-line">
                          <th scope="row" className={`py-3 text-left font-normal ${isToday ? 'text-bone' : 'text-bone/60'}`}>
                            {h.days}
                          </th>
                          <td className={`py-3 text-right tabular-nums ${isToday ? 'font-semibold text-sand' : 'text-bone/80'}`}>{h.time}</td>
                        </tr>
                      )
                    })}
                    <tr className="border-t border-b border-line">
                      <th scope="row" className={`py-3 text-left font-normal ${today === 0 ? 'text-bone' : 'text-bone/60'}`}>
                        Domenica
                      </th>
                      <td className="py-3 text-right text-bone/50">Chiuso</td>
                    </tr>
                  </tbody>
                </table>

                <div className="mt-10 flex flex-wrap gap-3">
                  <a
                    href={l.phoneHref}
                    className="inline-flex h-12 items-center gap-2 rounded-full bg-bone px-6 text-sm font-semibold text-ink transition-colors hover:bg-sand"
                  >
                    Chiama {l.phone}
                  </a>
                  <a
                    href={l.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-12 items-center gap-2 rounded-full border border-line px-6 text-sm font-semibold transition-colors hover:border-bone/50"
                  >
                    Indicazioni →
                  </a>
                </div>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
