import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { gsap, useGSAP, RM } from '../lib/gsap'

/** Magnit effektli tugma (sichqonchaga ergashadi). */
export default function Btn({ to, variant = 'gold', arrow, children, className = '', ...rest }) {
  const ref = useRef(null)
  useGSAP(
    () => {
      const el = ref.current
      if (RM || !el || matchMedia('(hover:none)').matches) return
      const xTo = gsap.quickTo(el, 'x', { duration: 0.5, ease: 'power3' })
      const yTo = gsap.quickTo(el, 'y', { duration: 0.5, ease: 'power3' })
      const move = (e) => {
        const r = el.getBoundingClientRect()
        xTo((e.clientX - r.left - r.width / 2) * 0.25)
        yTo((e.clientY - r.top - r.height / 2) * 0.35)
      }
      const leave = () => {
        xTo(0)
        yTo(0)
      }
      el.addEventListener('mousemove', move)
      el.addEventListener('mouseleave', leave)
      return () => {
        el.removeEventListener('mousemove', move)
        el.removeEventListener('mouseleave', leave)
      }
    },
    { scope: ref },
  )
  const cls = `btn b-${variant} ${className}`
  const inner = (
    <>
      {children}
      {arrow && <span className="ar">↗</span>}
    </>
  )
  if (to)
    return (
      <Link ref={ref} to={to} className={cls} data-cursor="big" {...rest}>
        {inner}
      </Link>
    )
  return (
    <button ref={ref} className={cls} data-cursor="big" {...rest}>
      {inner}
    </button>
  )
}
