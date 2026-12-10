import { useRef } from 'react'
import { gsap, useGSAP, RM } from '../lib/gsap'

const fmt = (v, dec) => v.toFixed(dec).replace(/\B(?=(\d{3})+(?!\d))/g, ' ')

export default function CountUp({ to, dec = 0, suffix = '', style }) {
  const ref = useRef(null)
  useGSAP(
    () => {
      const el = ref.current
      if (RM) {
        el.textContent = fmt(to, dec) + suffix
        return
      }
      const o = { v: 0 }
      gsap.to(o, {
        v: to,
        duration: 2,
        ease: 'power2.out',
        onUpdate: () => (el.textContent = fmt(o.v, dec) + suffix),
        scrollTrigger: { trigger: el, start: 'top 85%', once: true },
      })
    },
    { scope: ref },
  )
  return (
    <b ref={ref} style={style}>
      0{suffix}
    </b>
  )
}
