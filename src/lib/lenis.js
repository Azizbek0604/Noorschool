import Lenis from 'lenis'
import { gsap, ScrollTrigger, RM } from './gsap'

let lenis = null

export function startLenis() {
  if (RM || lenis) return lenis
  lenis = new Lenis({
    duration: 1.15,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
  })
  lenis.on('scroll', ScrollTrigger.update)
  gsap.ticker.add((t) => lenis.raf(t * 1000))
  gsap.ticker.lagSmoothing(0)
  return lenis
}

export const getLenis = () => lenis

export function scrollTo(target, opts = {}) {
  if (lenis) lenis.scrollTo(target, { offset: -90, duration: 1.2, ...opts })
  else if (typeof target === 'number') window.scrollTo({ top: target, behavior: RM ? 'auto' : 'smooth' })
  else document.querySelector(target)?.scrollIntoView({ behavior: RM ? 'auto' : 'smooth' })
}

export function lockScroll(on) {
  if (!lenis) {
    document.body.style.overflow = on ? 'hidden' : ''
    return
  }
  on ? lenis.stop() : lenis.start()
}
