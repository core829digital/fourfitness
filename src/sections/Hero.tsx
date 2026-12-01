import { animate, motion, useInView, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { useEffect, useRef } from 'react'
import { Button } from '../components/ui/Button'
import { Img } from '../components/ui/Img'
import { EASE } from '../lib/motion'

const STATS = [
  { value: 20, suffix: '+', label: 'anni di allenamento seguito' },
  { value: 2, suffix: '', label: 'club: Arezzo e Castiglion F.no' },
  { value: 150, suffix: '', label: 'palestre d’Italia per For Men Magazine', prefix: 'Top ' },
  { value: 4, suffix: '', label: 'professionisti in un solo percorso' },
]

function Counter({ to, run }: { to: number; run: boolean }) {
  const ref = useRef<HTMLSpanElement>(null)
  const reduce = useReducedMotion()
  useEffect(() => {
    if (!run || !ref.current) return
    if (reduce) {
      ref.current.textContent = String(to)
      return
    }
    const ctrl = animate(0, to, {
      duration: 1.6,
      ease: EASE,
      onUpdate: (v) => {
        if (ref.current) ref.current.textContent = String(Math.round(v))
      },
    })
    return () => ctrl.stop()
  }, [run, to, reduce])
  return <span ref={ref}>0</span>
}

export function Hero({ ready }: { ready: boolean }) {
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const statsRef = useRef<HTMLDListElement>(null)
  const statsInView = useInView(statsRef, { once: true })
  const play = ready

  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const imgY = useTransform(scrollYProgress, [0, 1], reduce ? ['0%', '0%'] : ['0%', '22%'])
  const contentY = useTransform(scrollYProgress, [0, 1], reduce ? ['0%', '0%'] : ['0%', '-18%'])
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0])

  const state = play ? 'show' : 'hidden'
  const line = (delay: number) => ({
    hidden: { y: reduce ? '0%' : '108%' },
    show: { y: '0%', transition: { duration: 1.15, delay, ease: EASE } },
  })
  const fadeIn = (delay: number) => ({
    hidden: { opacity: reduce ? 1 : 0, y: reduce ? 0 : 18 },
    show: { opacity: 1, y: 0, transition: { duration: 1, delay, ease: EASE } },
  })

  return (
    <section ref={ref} id="top" className="relative flex min-h-[100svh] flex-col overflow-hidden bg-ink" aria-labelledby="hero-title">
      {/* Fotografia reale della sala attrezzi di Arezzo */}
      <motion.div className="absolute inset-0 grain" style={{ y: imgY }} aria-hidden="true">
        <motion.div
          className="h-full w-full"
          initial={reduce ? false : { scale: 1.25 }}
          animate={play ? { scale: 1.06 } : undefined}
          transition={{ duration: 2.6, ease: EASE }}
        >
          <Img
            name="club-sala-attrezzi"
            widths={[960, 1280]}
            width={1280}
            height={720}
            alt=""
            priority
            className="photo-grade h-full w-full object-cover object-[60%_50%]"
          />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/55 to-ink/30" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/80 via-ink/20 to-transparent" />
      </motion.div>

      <motion.div style={{ y: contentY, opacity: fade }} className="container-x relative z-10 flex flex-1 flex-col justify-end pt-32 pb-10 sm:pb-14">
        <motion.p variants={fadeIn(0.15)} initial="hidden" animate={state} className="eyebrow mb-6 flex items-center gap-3">
          <span className="h-px w-8 bg-sand" aria-hidden="true" />
          Arezzo · Castiglion Fiorentino
        </motion.p>

        <h1 id="hero-title" className="display text-[clamp(3.6rem,13.5vw,12.5rem)]">
          <span className="block overflow-hidden pb-[0.04em]">
            <motion.span className="block" variants={line(0.2)} initial="hidden" animate={state}>
              Allenati come
            </motion.span>
          </span>
          <span className="block overflow-hidden pb-[0.06em]">
            <motion.span className="block" variants={line(0.3)} initial="hidden" animate={state}>
              i <span className="text-sand">campioni</span>.
            </motion.span>
          </span>
        </h1>

        <div className="mt-8 grid gap-8 lg:mt-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <span className="block overflow-hidden">
              <motion.span
                className="serif-accent block text-[clamp(1.75rem,3.6vw,3rem)] leading-[1.05] text-bone"
                variants={line(0.45)}
                initial="hidden"
                animate={state}
              >
                Vinci la sfida con te stesso.
              </motion.span>
            </span>
            <motion.p variants={fadeIn(0.6)} initial="hidden" animate={state} className="mt-5 max-w-xl text-base leading-relaxed text-bone/75 sm:text-lg">
              Condizionamento fisico, Reformer Pilates e Mental Coaching in un unico percorso su misura. Seguito ogni giorno da
              chi ha allenato campioni.
            </motion.p>
          </div>
          <motion.div variants={fadeIn(0.75)} initial="hidden" animate={state} className="flex flex-wrap gap-3 lg:col-span-5 lg:justify-end">
            <Button href="#contatti">Prenota la Prima Visita</Button>
            <Button href="#metodo" variant="ghost">
              Scopri il metodo
            </Button>
          </motion.div>
        </div>

        <motion.dl
          ref={statsRef}
          variants={fadeIn(0.95)}
          initial="hidden"
          animate={state}
          className="mt-12 grid grid-cols-2 gap-x-6 gap-y-6 border-t border-line pt-6 sm:mt-16 lg:grid-cols-4"
        >
          {STATS.map((s) => (
            <div key={s.label} className="flex flex-col gap-1">
              <dt className="order-2 text-xs leading-snug text-bone/60 sm:text-sm">{s.label}</dt>
              <dd className="display order-1 text-4xl text-bone sm:text-5xl">
                {s.prefix}
                <Counter to={s.value} run={play && statsInView} />
                <span className="text-sand">{s.suffix}</span>
              </dd>
            </div>
          ))}
        </motion.dl>
      </motion.div>
    </section>
  )
}
