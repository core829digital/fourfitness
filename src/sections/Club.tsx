import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'framer-motion'
import { useRef } from 'react'
import { Button } from '../components/ui/Button'
import { Img } from '../components/ui/Img'
import { FadeIn } from '../components/ui/Reveal'
import { SectionHead } from '../components/ui/SectionHead'
import { AMENITIES, BRAND } from '../data/site'

type Shot = { name: string; w: number; h: number; alt: string; widths: number[] }

const COLUMNS: Shot[][] = [
  [
    { name: 'club-ingresso', w: 900, h: 429, widths: [900], alt: 'Ingresso illuminato del club di Arezzo' },
    { name: 'club-cardio', w: 1024, h: 682, widths: [1024], alt: 'Area cardio con attrezzature Technogym' },
    { name: 'club-spogliatoi', w: 1024, h: 682, widths: [1024], alt: 'Spogliatoi con armadietti chiusi' },
  ],
  [
    { name: 'personal-training', w: 1200, h: 638, widths: [800, 1200], alt: 'Allenamento con Personal Trainer' },
    { name: 'club-functional-2', w: 1024, h: 682, widths: [1024], alt: 'Area functional training' },
    { name: 'club-docce', w: 1024, h: 682, widths: [1024], alt: 'Docce del club' },
  ],
  [
    { name: 'club-isotonici', w: 1024, h: 682, widths: [1024], alt: 'Sala macchine isotoniche' },
    { name: 'club-sala-attrezzi', w: 1280, h: 720, widths: [960, 1280], alt: 'Sala attrezzi Technogym' },
    { name: 'club-corsie', w: 1024, h: 682, widths: [1024], alt: 'Le corsie numerate' },
  ],
]

function Column({ shots, y, className }: { shots: Shot[]; y: MotionValue<string>; className?: string }) {
  return (
    <motion.div style={{ y }} className={`flex flex-col gap-3 sm:gap-4 ${className ?? ''}`}>
      {shots.map((s) => (
        <figure key={s.name} className="group relative aspect-[4/5] overflow-hidden grain">
          <Img
            name={s.name}
            widths={s.widths}
            width={s.w}
            height={s.h}
            alt={s.alt}
            sizes="(min-width: 1024px) 30vw, 50vw"
            className="photo-grade h-full w-full object-cover transition-transform duration-[1.4s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
          />
        </figure>
      ))}
    </motion.div>
  )
}

export function Club() {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const a = useTransform(scrollYProgress, [0, 1], reduce ? ['0%', '0%'] : ['6%', '-14%'])
  const b = useTransform(scrollYProgress, [0, 1], reduce ? ['0%', '0%'] : ['-10%', '6%'])
  const c = useTransform(scrollYProgress, [0, 1], reduce ? ['0%', '0%'] : ['10%', '-20%'])

  return (
    <section id="club" className="relative overflow-hidden bg-ink-2 py-24 sm:py-36" aria-labelledby="club-title">
      <div className="container-x">
        <SectionHead
          id="club-title"
          index="07"
          eyebrow="Il club"
          title={['Il lusso del', 'fitness, a due', <span key="accent" className="serif-accent text-sand">passi da casa.</span>]}
          intro="Ambienti rinnovati, tecnologia Technogym e la chiave elettronica che ricorda il tuo programma. Comfort, igiene e cura del dettaglio in ogni spazio."
        />

        <div ref={ref} className="mt-16 grid h-[40rem] grid-cols-2 gap-3 overflow-hidden sm:mt-24 sm:h-[52rem] sm:gap-4 lg:grid-cols-3">
          <Column shots={COLUMNS[0]} y={a} />
          <Column shots={COLUMNS[1]} y={b} />
          <Column shots={COLUMNS[2]} y={c} className="hidden lg:flex" />
        </div>

        <div className="mt-16 grid gap-10 lg:grid-cols-12 lg:items-center">
          <ul className="grid grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-4 lg:col-span-9">
            {AMENITIES.map((a, i) => (
              <FadeIn key={a} as="li" delay={i * 0.04} className="flex items-center gap-3 border-t border-line pt-4 text-sm text-bone/80">
                <span className="h-2 w-2 shrink-0 border border-sand" aria-hidden="true" />
                {a}
              </FadeIn>
            ))}
          </ul>
          <FadeIn className="lg:col-span-3 lg:text-right">
            <Button href={BRAND.virtualTourUrl} variant="ghost" external>
              Virtual tour 360°
            </Button>
          </FadeIn>
        </div>
      </div>
    </section>
  )
}
