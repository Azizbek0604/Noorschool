import { useRef } from 'react'
import { gsap, useGSAP, RM } from '../lib/gsap'

/** Sarlavhani so'zlarga bo'lib, pastdan chiqarib animatsiya qiladi. */
export default function SplitText({ as: Tag = 'h2', text, className, style, delay = 0, onScroll = true }) {
  const ref = useRef(null)
  useGSAP(
    () => {
      if (RM) return
      const words = ref.current.querySelectorAll('.split-line > span')
      gsap.from(words, {
        yPercent: 110,
        rotate: 4,
        duration: 1.1,
        ease: 'power4.out',
        stagger: 0.06,
        delay,
        scrollTrigger: onScroll ? { trigger: ref.current, start: 'top 88%', once: true } : undefined,
      })
    },
    { scope: ref },
  )
  return (
    <Tag ref={ref} className={className} style={style} aria-label={text}>
      {text.split(' ').map((w, i) => (
        <span key={i} className="split-line" style={{ display: 'inline-block' }} aria-hidden="true">
          <span>{w}</span>
          {' '}
        </span>
      ))}
    </Tag>
  )
}
