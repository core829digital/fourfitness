import type { ImgHTMLAttributes } from 'react'

type Props = Omit<ImgHTMLAttributes<HTMLImageElement>, 'src' | 'srcSet'> & {
  /** Nome base in /public/images, es. "club-corsie" */
  name: string
  widths: number[]
  width: number
  height: number
  alt: string
  priority?: boolean
}

/** Immagine responsive WebP con dimensioni intrinseche (zero layout shift). */
export function Img({ name, widths, width, height, alt, priority, sizes = '100vw', ...rest }: Props) {
  const src = (w: number) => `/images/${name}-${w}.webp`
  return (
    <img
      src={src(widths[widths.length - 1])}
      srcSet={widths.length > 1 ? widths.map((w) => `${src(w)} ${w}w`).join(', ') : undefined}
      sizes={widths.length > 1 ? sizes : undefined}
      width={width}
      height={height}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      decoding={priority ? 'sync' : 'async'}
      fetchPriority={priority ? 'high' : 'auto'}
      {...rest}
    />
  )
}
