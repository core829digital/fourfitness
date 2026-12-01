import Lenis from 'lenis'
import { useEffect } from 'react'

let instance: Lenis | null = null

/** Smooth scroll inerziale; disattivato con prefers-reduced-motion. */
export function useLenis() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const lenis = new Lenis({ duration: 1.15, smoothWheel: true, anchors: { offset: -72 } })
    instance = lenis
    let raf = 0
    const loop = (time: number) => {
      lenis.raf(time)
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    return () => {
      cancelAnimationFrame(raf)
      lenis.destroy()
      instance = null
    }
  }, [])
}

export const lenis = {
  stop: () => instance?.stop(),
  start: () => instance?.start(),
}
