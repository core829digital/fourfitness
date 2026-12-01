import type { ReactNode } from 'react'
import { FadeIn, RevealLines } from './Reveal'

type Props = {
  index: string
  eyebrow: string
  title: ReactNode[]
  intro?: ReactNode
  align?: 'left' | 'split'
  id?: string
}

/** Intestazione di sezione coerente: numero + etichetta, titolo a maschera, intro. */
export function SectionHead({ index, eyebrow, title, intro, align = 'split', id }: Props) {
  return (
    <div className={align === 'split' ? 'grid gap-8 lg:grid-cols-12 lg:items-end' : 'max-w-4xl'}>
      <div className={align === 'split' ? 'lg:col-span-7' : ''}>
        <FadeIn className="mb-6 flex items-center gap-4">
          <span className="font-serif text-lg text-mute italic">{index}</span>
          <span className="h-px w-10 bg-sand/60" aria-hidden="true" />
          <span className="eyebrow">{eyebrow}</span>
        </FadeIn>
        <RevealLines id={id} lines={title} className="display text-[clamp(2.9rem,7.4vw,6.6rem)]" />
      </div>
      {intro && (
        <FadeIn delay={0.15} className={align === 'split' ? 'lg:col-span-5 lg:pb-3' : 'mt-8'}>
          <p className="max-w-md text-base leading-relaxed text-bone/70 sm:text-lg">{intro}</p>
        </FadeIn>
      )}
    </div>
  )
}
