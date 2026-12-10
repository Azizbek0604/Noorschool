import { useRef } from 'react'
import { useL } from '../i18n'
import { gsap, ScrollTrigger, useGSAP, RM } from '../lib/gsap'

/** Cheksiz yuguruvchi qator: scroll tezligiga qarab tezlashadi va yo'nalishini o'zgartiradi. */
export default function Marquee() {
  const ref = useRef(null)
  const { L } = useL()
  const MARQUEE = L.marquee
  useGSAP(
    () => {
      if (RM) return
      const track = ref.current.querySelector('.track')
      const loop = gsap.to(track, { xPercent: -50, duration: 38, ease: 'none', repeat: -1 })
      let dir = 1
      ScrollTrigger.create({
        trigger: ref.current,
        start: 'top bottom',
        end: 'bottom top',
        onUpdate: (self) => {
          const v = self.getVelocity()
          if (v !== 0) dir = v > 0 ? 1 : -1
          gsap.to(loop, {
            timeScale: dir * (1 + Math.min(Math.abs(v) / 250, 5)),
            duration: 0.3,
            overwrite: true,
          })
          gsap.to(loop, { timeScale: dir, duration: 1.2, delay: 0.3, overwrite: false })
        },
      })
    },
    { scope: ref },
  )
  const items = [...MARQUEE, ...MARQUEE]
  return (
    <div ref={ref} className="marq" aria-hidden="true">
      <div className="track">
        {items.map((t, i) => (
          <span key={i}>{t}</span>
        ))}
      </div>
    </div>
  )
}
