import { motion, useReducedMotion } from 'framer-motion'
import { useState } from 'react'
import { Button } from '../components/ui/Button'
import { FadeIn, RevealLines } from '../components/ui/Reveal'
import { BRAND, GIFT_CARDS } from '../data/site'
import { EASE } from '../lib/motion'

/** Gift Card (acquisto diretto PayPal già attivo sul sito) + Welfare aziendale. */
export function Gifts() {
  const reduce = useReducedMotion()
  const [sel, setSel] = useState(1)
  const card = GIFT_CARDS[sel]

  return (
    <section className="relative bg-ink py-24 sm:py-32" aria-labelledby="gift-title">
      <div className="container-x grid gap-4 lg:grid-cols-12">
        <div className="relative overflow-hidden border border-line bg-ink-2 p-8 sm:p-12 lg:col-span-7">
          <p className="eyebrow">11 — Gift Card</p>
          <RevealLines
            id="gift-title"
            lines={['Regala', <span key="accent" className="serif-accent text-sand">benessere.</span>]}
            className="display mt-6 text-[clamp(2.75rem,6vw,5.25rem)]"
          />
          <p className="mt-6 max-w-md text-bone/70">
            Credito a scalare su abbonamenti e servizi, valido 12 mesi in tutti i centri Four Fitness. Il regalo perfetto,
            con la massima libertà di utilizzo.
          </p>

          <div className="mt-10 flex flex-wrap gap-2" role="radiogroup" aria-label="Importo Gift Card">
            {GIFT_CARDS.map((g, k) => (
              <button
                key={g.value}
                type="button"
                role="radio"
                aria-checked={k === sel}
                onClick={() => setSel(k)}
                className={`relative h-12 min-w-[4.75rem] rounded-full border px-5 text-sm font-semibold transition-colors duration-300 ${
                  k === sel ? 'border-sand text-ink' : 'border-line text-bone/80 hover:border-bone/40'
                }`}
              >
                {k === sel && (
                  <motion.span
                    layoutId="gift-pill"
                    className="absolute inset-0 rounded-full bg-sand"
                    transition={reduce ? { duration: 0 } : { duration: 0.5, ease: EASE }}
                  />
                )}
                <span className="relative">{g.value} €</span>
              </button>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-5">
            <Button href={card.url} external>
              Acquista {card.value} €
            </Button>
            <a href={BRAND.giftCardUrl} target="_blank" rel="noopener noreferrer" className="text-sm text-bone/60 underline-offset-4 hover:text-bone hover:underline">
              Importo personalizzato
            </a>
          </div>
          <p className="mt-4 text-xs text-bone/40">Pagamento sicuro tramite PayPal.</p>

          <span aria-hidden="true" className="display pointer-events-none absolute -right-4 -bottom-10 text-[11rem] leading-none text-bone/[0.03] sm:text-[16rem]">
            {card.value}€
          </span>
        </div>

        <FadeIn className="flex flex-col justify-between gap-10 bg-sand p-8 text-ink sm:p-12 lg:col-span-5">
          <div>
            <p className="text-[0.72rem] font-semibold tracking-[0.24em] uppercase">Per le aziende</p>
            <h3 className="display mt-6 text-[clamp(2.5rem,4.6vw,4rem)]">Benessere nella tua azienda</h3>
            <p className="mt-6 text-ink/75">
              Welfare aziendale su misura: abbonamenti agevolati, corsi mirati, personal training, consulenza nutrizionale ed
              eventi. Dipendenti più sani e motivati, meno assenteismo, vantaggi fiscali.
            </p>
          </div>
          <Button href={BRAND.welfareUrl} external variant="light" className="!bg-ink !text-bone self-start">
            Consulenza gratuita
          </Button>
        </FadeIn>
      </div>
    </section>
  )
}
