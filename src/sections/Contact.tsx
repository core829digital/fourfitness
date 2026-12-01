import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useId, useState, type FormEvent, type ReactNode } from 'react'
import { Logo } from '../components/brand/Logo'
import { FadeIn, RevealLines } from '../components/ui/Reveal'
import { BRAND, GOALS, LOCATIONS } from '../data/site'
import { EASE } from '../lib/motion'

const INTERESTS = ['Prima Visita', 'Experience Pass', 'Reformer Pilates', 'The Off Season', 'Corsi di gruppo'] as const
const SEDI = ['Arezzo', 'Castiglion Fiorentino', 'Percorso online'] as const
const TIMES = ['Mattina', 'Pomeriggio', 'Sera'] as const

type Status = 'idle' | 'sending' | 'sent' | 'error'
type Errors = Partial<Record<'name' | 'phone' | 'email' | 'privacy', string>>

const ENDPOINT = import.meta.env.VITE_FORM_ENDPOINT as string | undefined

function Chips<T extends string>({
  legend,
  options,
  value,
  onChange,
  multiple,
}: {
  legend: string
  options: readonly T[]
  value: T[]
  onChange: (v: T[]) => void
  multiple?: boolean
}) {
  const toggle = (o: T) => {
    if (multiple) onChange(value.includes(o) ? value.filter((v) => v !== o) : [...value, o])
    else onChange([o])
  }
  return (
    <fieldset>
      <legend className="mb-3 text-xs font-semibold tracking-[0.18em] text-bone/60 uppercase">{legend}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((o) => {
          const on = value.includes(o)
          return (
            <button
              key={o}
              type="button"
              aria-pressed={on}
              onClick={() => toggle(o)}
              className={`rounded-full border px-4 py-2.5 text-sm transition-colors duration-300 ${
                on ? 'border-sand bg-sand font-semibold text-ink' : 'border-line text-bone/80 hover:border-bone/40'
              }`}
            >
              {o}
            </button>
          )
        })}
      </div>
    </fieldset>
  )
}

function Field({
  label,
  error,
  children,
  id,
}: {
  label: string
  error?: string
  children: ReactNode
  id: string
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-xs font-semibold tracking-[0.18em] text-bone/60 uppercase">
        {label}
      </label>
      {children}
      <AnimatePresence>
        {error && (
          <motion.p
            id={`${id}-err`}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-2 text-sm text-[#f0a08a]"
          >
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  )
}

const inputCls =
  'h-14 w-full border-0 border-b border-line bg-transparent px-0 text-lg text-bone placeholder:text-bone/30 transition-colors focus:border-sand focus:ring-0 focus:outline-none aria-[invalid=true]:border-[#f0a08a]'

export function Contact() {
  const uid = useId()
  const reduce = useReducedMotion()
  const [status, setStatus] = useState<Status>('idle')
  const [errors, setErrors] = useState<Errors>({})
  const [interest, setInterest] = useState<(typeof INTERESTS)[number][]>(['Prima Visita'])
  const [sede, setSede] = useState<(typeof SEDI)[number][]>([])
  const [goals, setGoals] = useState<(typeof GOALS)[number][]>([])
  const [time, setTime] = useState<(typeof TIMES)[number][]>([])

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const fd = new FormData(e.currentTarget)
    if (fd.get('company')) return // honeypot anti-spam
    const name = String(fd.get('name') ?? '').trim()
    const phone = String(fd.get('phone') ?? '').trim()
    const email = String(fd.get('email') ?? '').trim()
    const message = String(fd.get('message') ?? '').trim()
    const privacy = fd.get('privacy') === 'on'

    const next: Errors = {}
    if (name.length < 2) next.name = 'Inserisci nome e cognome.'
    if (!/^[+\d][\d\s./-]{7,}$/.test(phone)) next.phone = 'Inserisci un numero di telefono valido.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) next.email = 'Inserisci un indirizzo email valido.'
    if (!privacy) next.privacy = 'Serve il consenso per poterti ricontattare.'
    setErrors(next)
    if (Object.keys(next).length) {
      const first = Object.keys(next)[0]
      document.getElementById(`${uid}-${first}`)?.focus()
      return
    }

    const payload = {
      nome: name,
      telefono: phone,
      email,
      interesse: interest.join(', '),
      sede: sede.join(', ') || 'Non indicata',
      obiettivi: goals.join(', ') || 'Non indicati',
      fascia_oraria: time.join(', ') || 'Indifferente',
      messaggio: message,
    }

    if (!ENDPOINT) {
      // Nessun endpoint configurato: email precompilata a info@fourfitness.it
      const body = Object.entries(payload)
        .map(([k, v]) => `${k.replace('_', ' ')}: ${v}`)
        .join('\n')
      window.location.href = `mailto:${BRAND.email}?subject=${encodeURIComponent(`Richiesta ${payload.interesse} — ${name}`)}&body=${encodeURIComponent(body)}`
      setStatus('sent')
      return
    }

    setStatus('sending')
    try {
      const res = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ ...payload, _subject: `Landing Four Fitness — ${payload.interesse}` }),
      })
      setStatus(res.ok ? 'sent' : 'error')
    } catch {
      setStatus('error')
    }
  }

  const aria = (k: keyof Errors) => ({
    id: `${uid}-${k}`,
    'aria-invalid': errors[k] ? true : undefined,
    'aria-describedby': errors[k] ? `${uid}-${k}-err` : undefined,
  })

  return (
    <section id="contatti" className="relative overflow-hidden bg-ink py-24 sm:py-36" aria-labelledby="contatti-title">
      <div className="container-x grid gap-16 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <FadeIn className="mb-6 flex items-center gap-4">
            <span className="font-serif text-lg text-mute italic">13</span>
            <span className="h-px w-10 bg-sand/60" aria-hidden="true" />
            <span className="eyebrow">Inizia adesso</span>
          </FadeIn>
          <RevealLines
            id="contatti-title"
            lines={['Il primo passo', 'è una', <span key="accent" className="serif-accent text-sand">conversazione.</span>]}
            className="display text-[clamp(2.9rem,6.4vw,6rem)]"
          />
          <FadeIn delay={0.1}>
            <p className="mt-8 max-w-md text-lg leading-relaxed text-bone/70">
              Lasciaci i tuoi riferimenti: un consulente ti ricontatterà per pianificare la tua Prima Visita e trovare insieme il
              percorso più adatto. Senza impegno.
            </p>
          </FadeIn>
          <FadeIn delay={0.2} className="mt-12 grid gap-6 border-t border-line pt-8 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
            {LOCATIONS.map((l) => (
              <a key={l.id} href={l.phoneHref} className="group block">
                <span className="text-xs tracking-[0.18em] text-bone/50 uppercase">{l.city}</span>
                <span className="display mt-2 block text-3xl transition-colors group-hover:text-sand">{l.phone}</span>
              </a>
            ))}
            <a href={`mailto:${BRAND.email}`} className="group block">
              <span className="text-xs tracking-[0.18em] text-bone/50 uppercase">Email</span>
              <span className="mt-2 block text-lg transition-colors group-hover:text-sand">{BRAND.email}</span>
            </a>
          </FadeIn>
        </div>

        <div className="relative lg:col-span-7">
          <AnimatePresence mode="wait">
            {status === 'sent' ? (
              <motion.div
                key="sent"
                initial={reduce ? false : { opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: EASE }}
                className="flex h-full min-h-[32rem] flex-col items-start justify-center border border-line bg-ink-2 p-10 sm:p-14"
                role="status"
              >
                <Logo animate className="h-24 w-auto text-bone" />
                <p className="display mt-10 text-5xl sm:text-6xl">Grazie!</p>
                <p className="mt-5 max-w-md text-lg text-bone/70">
                  {ENDPOINT
                    ? 'Abbiamo ricevuto la tua richiesta: il nostro staff ti ricontatterà il prima possibile.'
                    : 'Si è aperta la tua app email con la richiesta già compilata: premi “Invia” e ti ricontatteremo il prima possibile.'}
                </p>
                <button
                  type="button"
                  onClick={() => setStatus('idle')}
                  className="mt-8 text-sm text-sand underline-offset-4 hover:underline"
                >
                  Invia un’altra richiesta
                </button>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                noValidate
                onSubmit={onSubmit}
                exit={{ opacity: 0, y: -20 }}
                className="grid gap-10 border border-line bg-ink-2 p-6 sm:p-10 lg:p-12"
              >
                <Chips legend="Mi interessa" options={INTERESTS} value={interest} onChange={(v) => setInterest(v.length ? v : interest)} />

                <div className="grid gap-8 sm:grid-cols-2">
                  <div className="sm:col-span-2">
                    <Field label="Nome e cognome *" id={`${uid}-name`} error={errors.name}>
                      <input name="name" autoComplete="name" className={inputCls} placeholder="Mario Rossi" {...aria('name')} />
                    </Field>
                  </div>
                  <Field label="Telefono *" id={`${uid}-phone`} error={errors.phone}>
                    <input name="phone" type="tel" inputMode="tel" autoComplete="tel" className={inputCls} placeholder="333 123 4567" {...aria('phone')} />
                  </Field>
                  <Field label="Email *" id={`${uid}-email`} error={errors.email}>
                    <input name="email" type="email" inputMode="email" autoComplete="email" className={inputCls} placeholder="nome@email.it" {...aria('email')} />
                  </Field>
                </div>

                <Chips legend="Sede" options={SEDI} value={sede} onChange={setSede} />
                <Chips legend="Il tuo obiettivo (anche più di uno)" options={GOALS} value={goals} onChange={setGoals} multiple />
                <Chips legend="Quando preferisci essere contattat*" options={TIMES} value={time} onChange={setTime} multiple />

                <Field label="Raccontaci di te (facoltativo)" id={`${uid}-message`}>
                  <textarea
                    id={`${uid}-message`}
                    name="message"
                    rows={3}
                    className={`${inputCls} h-auto resize-none py-3`}
                    placeholder="Esperienze passate, esigenze, codice promo…"
                  />
                </Field>

                {/* Honeypot: invisibile agli utenti, intercetta i bot */}
                <input type="text" name="company" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

                <div>
                  <label className="flex cursor-pointer items-start gap-3 text-sm leading-relaxed text-bone/70">
                    <input
                      type="checkbox"
                      name="privacy"
                      className="mt-1 h-5 w-5 shrink-0 cursor-pointer accent-[#d9b27a]"
                      {...aria('privacy')}
                    />
                    <span>
                      Acconsento al trattamento dei dati per essere ricontattato, come da{' '}
                      <a href={BRAND.privacyUrl} target="_blank" rel="noopener noreferrer" className="text-sand underline underline-offset-4">
                        privacy policy
                      </a>
                      . Posso revocare il consenso in qualsiasi momento. *
                    </span>
                  </label>
                  {errors.privacy && (
                    <p id={`${uid}-privacy-err`} className="mt-2 text-sm text-[#f0a08a]">
                      {errors.privacy}
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-5">
                  <button
                    type="submit"
                    disabled={status === 'sending'}
                    className="group relative inline-flex h-16 items-center gap-3 overflow-hidden rounded-full bg-sand px-9 text-sm font-semibold tracking-[0.14em] text-ink uppercase disabled:opacity-60"
                  >
                    <span className="absolute inset-0 translate-y-full rounded-full bg-bone transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0" />
                    <span className="relative">{status === 'sending' ? 'Invio in corso…' : 'Invia la richiesta'}</span>
                    <span className="relative transition-transform duration-500 group-hover:translate-x-1" aria-hidden="true">
                      →
                    </span>
                  </button>
                  {status === 'error' && (
                    <p className="text-sm text-[#f0a08a]" role="alert">
                      Invio non riuscito. Riprova o chiamaci al {LOCATIONS[0].phone}.
                    </p>
                  )}
                </div>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
