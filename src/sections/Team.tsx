import { motion, useMotionValue, useReducedMotion, animate } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { Img } from '../components/ui/Img'
import { SectionHead } from '../components/ui/SectionHead'
import { BRAND, TEAM } from '../data/site'
import { EASE } from '../lib/motion'

/** Team "Human Touch Trainer": carosello trascinabile con frecce accessibili. */
export function Team() {
  const viewport = useRef<HTMLDivElement>(null)
  const track = useRef<HTMLUListElement>(null)
  const reduce = useReducedMotion()
  const x = useMotionValue(0)
  const [limit, setLimit] = useState(0)

  useEffect(() => {
    const measure = () => {
      if (!viewport.current || !track.current) return
      setLimit(Math.max(0, track.current.scrollWidth - viewport.current.clientWidth))
    }
    measure()
    const ro = new ResizeObserver(measure)
    if (track.current) ro.observe(track.current)
    return () => ro.disconnect()
  }, [])

  const step = (dir: 1 | -1) => {
    const card = track.current?.firstElementChild as HTMLElement | null
    const delta = (card?.offsetWidth ?? 300) + 16
    const next = Math.min(0, Math.max(-limit, x.get() - dir * delta * 2))
    animate(x, next, reduce ? { duration: 0 } : { duration: 0.9, ease: EASE })
  }

  return (
    <section id="team" className="relative overflow-hidden bg-ink py-24 sm:py-36" aria-labelledby="team-title">
      <div className="container-x">
        <SectionHead
          id="team-title"
          index="08"
          eyebrow="Human Touch Trainer"
          title={['Allenati con', 'chi ha vinto', <span key="accent" className="serif-accent text-sand">davvero.</span>]}
          intro="Fondato da ex atleti professionisti — dal Milan alla Nazionale Under 21 — e cresciuto con un team qualificato che ti segue, ti corregge e ti motiva, ogni giorno."
        />

        <div className="mt-14 flex items-center justify-between gap-6 sm:mt-20">
          <p className="text-sm text-bone/50">
            <span className="hidden sm:inline">Trascina per scoprire il team · </span>
            {TEAM.length} professionisti
          </p>
          <div className="flex gap-2">
            {([-1, 1] as const).map((d) => (
              <button
                key={d}
                type="button"
                onClick={() => step(d)}
                className="grid h-12 w-12 place-items-center rounded-full border border-line text-lg transition-colors hover:border-sand hover:text-sand"
                aria-label={d === -1 ? 'Trainer precedenti' : 'Trainer successivi'}
              >
                {d === -1 ? '←' : '→'}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div ref={viewport} className="container-x mt-8 cursor-grab active:cursor-grabbing">
        <motion.ul
          ref={track}
          className="flex w-max gap-4"
          style={{ x }}
          drag="x"
          dragConstraints={{ left: -limit, right: 0 }}
          dragElastic={0.08}
          dragTransition={{ power: 0.25, timeConstant: 260 }}
        >
          {TEAM.map((m, i) => (
            <motion.li
              key={m.name}
              initial={reduce ? false : { opacity: 0, x: 60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, delay: Math.min(i, 5) * 0.07, ease: EASE }}
              className="group relative w-[17rem] shrink-0 select-none sm:w-[20rem]"
            >
              <div className="relative aspect-[4/5] overflow-hidden bg-ink-3">
                <Img
                  name={`staff/${m.img}`}
                  widths={[480]}
                  width={480}
                  height={480}
                  alt={`${m.name}, ${m.role}`}
                  draggable={false}
                  className="pointer-events-none h-full w-full object-cover grayscale transition-[filter,transform] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105 group-hover:grayscale-0"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/10 to-transparent opacity-90" />
                {m.founder && (
                  <span className="absolute top-4 left-4 rounded-full bg-sand px-3 py-1 text-[0.62rem] font-semibold tracking-[0.16em] text-ink uppercase">
                    Co-fondatore
                  </span>
                )}
                <p className="absolute inset-x-5 bottom-5 translate-y-3 text-sm leading-snug text-bone/0 transition-all duration-500 group-hover:translate-y-0 group-hover:text-bone/85">
                  {m.bio}
                </p>
              </div>
              <h3 className="mt-5 text-xl font-semibold">{m.name}</h3>
              <p className="mt-1 text-sm text-sand">{m.role}</p>
            </motion.li>
          ))}
          <li className="flex w-[17rem] shrink-0 flex-col justify-center border border-dashed border-line p-8 sm:w-[20rem]">
            <p className="display text-4xl">Vuoi lavorare con noi?</p>
            <a href={`mailto:${BRAND.email}?subject=Candidatura`} className="mt-6 text-sand underline-offset-4 hover:underline">
              Invia la tua candidatura →
            </a>
          </li>
        </motion.ul>
      </div>
    </section>
  )
}
