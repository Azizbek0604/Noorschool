import { useRef } from 'react'
import { gsap, ScrollTrigger, useGSAP, RM } from '../lib/gsap'

/** Ichidagi [data-rv] elementlarni scroll bo'lganda navbat bilan ko'rsatadi. */
export default function Reveal({ as: Tag = 'div', children, y = 50, stagger = 0.08, ...rest }) {
  const ref = useRef(null)
  useGSAP(
    () => {
      if (RM) return
      const items = gsap.utils.toArray(ref.current.querySelectorAll('[data-rv]'))
      const targets = items.length ? items : [ref.current]
      gsap.set(targets, { opacity: 0, y })
      ScrollTrigger.batch(targets, {
        start: 'top 90%',
        once: true,
        onEnter: (b) =>
          gsap.to(b, { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out', stagger, overwrite: true }),
      })
    },
    { scope: ref },
  )
  return (
    <Tag ref={ref} {...rest}>
      {children}
    </Tag>
  )
}
