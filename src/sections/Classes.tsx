import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { useLayoutEffect, useRef, useState } from 'react'
import { Button } from '../components/ui/Button'
import { Img } from '../components/ui/Img'
import { FadeIn, RevealLines } from '../components/ui/Reveal'
import { BRAND, CLASSES } from '../data/site'
import { useMediaQuery } from '../hooks/useMediaQuery'

function Intro() {
  return (
    <div className="flex shrink-0 flex-col justify-between gap-10 lg:w-[34rem] lg:pr-16">
      <div>
        <FadeIn className="mb-6 flex items-center gap-4">
          <span className="font-serif text-lg text-mute italic">05</span>
          <span className="h-px w-10 bg-sand/60" aria-hidden="true" />
          <span className="eyebrow">Corsi di gruppo</span>
        </FadeIn>
        <RevealLines
          id="corsi-title"
          lines={['La vita è', 'troppo breve', <span key="accent" className="serif-accent text-sand">per allenarsi da soli.</span>]}
          className="display text-[clamp(2.75rem,5.6vw,5.25rem)]"
        />
        <p className="mt-8 max-w-sm text-base leading-relaxed text-bone/70 sm:text-lg">
          Trova la tua tribù: corsi illimitati per ogni livello, guidati da istruttori che ti spingono oltre i limiti — sempre
          con il sorriso.
        </p>
      </div>
      <Button href={BRAND.orarioCorsiUrl} variant="ghost" external className="self-start">
        Orario corsi
      </Button>
    </div>
  )
}

function Card({ c, i }: { c: (typeof CLASSES)[number]; i: number }) {
  return (
    <li className="group relative flex h-[23rem] w-[16.5rem] shrink-0 snap-start flex-col justify-between overflow-hidden border border-line bg-ink-2 p-6 transition-colors duration-500 hover:border-sand/60 sm:h-[26rem] sm:w-[19rem] sm:p-7">
      <div className="flex items-center justify-between text-xs tracking-[0.2em] text-bone/50 uppercase">
        <span>{String(i + 1).padStart(2, '0')}</span>
        <span className="rounded-full border border-line px-3 py-1 text-[0.62rem] text-sand">{c.kind}</span>
      </div>
      <div>
        <h3 className="display text-[2.6rem] leading-[0.9] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-2 sm:text-5xl">
          {c.name}
        </h3>
        <p className="mt-4 text-sm text-bone/60">{c.tag}</p>
      </div>
      <span
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-sand transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100"
      />
    </li>
  )
}

function PhotoCard() {
  return (
    <li className="relative h-[23rem] w-[20rem] shrink-0 snap-start overflow-hidden grain sm:h-[26rem] sm:w-[30rem]">
      <Img
        name="corsi-pilates"
        widths={[919]}
        width={919}
        height={495}
        alt="Lezione di gruppo di Pilates"
        className="photo-grade h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-ink/80 to-transparent" />
      <p className="absolute bottom-6 left-6 max-w-[14rem] font-serif text-2xl leading-tight italic">
        Trova la tua tribù, scatena la tua energia.
      </p>
    </li>
  )
}

/** Desktop: scroll verticale convertito in scorrimento orizzontale. Mobile: swipe nativo. */
export function Classes() {
  const desktop = useMediaQuery('(min-width: 1024px)')
  const reduce = useReducedMotion()
  const pinned = desktop && !reduce
  const section = useRef<HTMLElement>(null)
  const track = useRef<HTMLDivElement>(null)
  const [distance, setDistance] = useState(0)

  useLayoutEffect(() => {
    if (!pinned || !track.current) return
    const measure = () => setDistance(Math.max(0, track.current!.scrollWidth - window.innerWidth))
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(track.current)
    window.addEventListener('resize', measure)
    return () => {
      ro.disconnect()
      window.removeEventListener('resize', measure)
    }
  }, [pinned])

  const { scrollYProgress } = useScroll({ target: section, offset: ['start start', 'end end'] })
  const x = useTransform(scrollYProgress, [0, 1], [0, -distance])

  const items = (
    <>
      <Intro />
      <ul className="flex gap-4">
        <PhotoCard />
        {CLASSES.map((c, i) => (
          <Card key={c.name} c={c} i={i} />
        ))}
      </ul>
    </>
  )

  if (!pinned) {
    return (
      <section id="corsi" className="bg-ink py-24 sm:py-32" aria-labelledby="corsi-title">
        <div className="container-x">
          <Intro />
        </div>
        <ul
          className="no-scrollbar mt-14 flex snap-x snap-mandatory scroll-px-4 gap-3 overflow-x-auto px-4 sm:scroll-px-8 sm:px-8"
          aria-label="Elenco corsi, scorri orizzontalmente"
        >
          <PhotoCard />
          {CLASSES.map((c, i) => (
            <Card key={c.name} c={c} i={i} />
          ))}
        </ul>
      </section>
    )
  }

  return (
    <section
      ref={section}
      id="corsi"
      className="relative bg-ink"
      style={{ height: `calc(100vh + ${distance}px)` }}
      aria-labelledby="corsi-title"
    >
      <div className="sticky top-0 flex h-screen items-center overflow-hidden">
        <motion.div ref={track} style={{ x }} className="flex items-stretch gap-4 pr-12 pl-12 will-change-transform">
          {items}
        </motion.div>
      </div>
    </section>
  )
}
