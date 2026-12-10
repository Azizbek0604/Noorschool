import { useEffect, useRef } from 'react'
import { gsap, RM } from '../lib/gsap'

/* **qalin** belgilangan joylarni <b> ga aylantiradi */
export const rich = (s) =>
  String(s)
    .split(/\*\*(.+?)\*\*/g)
    .map((p, i) => (i % 2 ? <b key={i}>{p}</b> : p))

/* "300+" yoki "70 mln+" — boshidagi son sanab chiqadi, qolgani o'zgarmaydi */
export function StatValue({ value, delay = 1 }) {
  const ref = useRef(null)
  const m = String(value).match(/^(\d+)(.*)$/)
  useEffect(() => {
    const num = String(value).match(/^(\d+)/)
    if (!num || RM || !ref.current) return
    const o = { v: 0 }
    const tw = gsap.to(o, {
      v: +num[1],
      duration: 2,
      delay,
      ease: 'power3.out',
      onUpdate: () => {
        if (ref.current) ref.current.textContent = Math.round(o.v)
      },
    })
    return () => tw.kill()
  }, [value, delay])
  if (!m)
    return (
      <b className="hs-num" dir="ltr">
        {value}
      </b>
    )
  return (
    <b className="hs-num" dir="ltr">
      <span ref={ref}>{RM ? m[1] : 0}</span>
      {m[2]}
    </b>
  )
}

const I = (d) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    {d}
  </svg>
)
export const STAT_ICONS = {
  student: I(
    <>
      <path d="M2 9l10-5 10 5-10 5z" />
      <path d="M6 11v5c3.5 2.5 8.5 2.5 12 0v-5" />
      <path d="M22 9v6" />
    </>,
  ),
  medal: I(
    <>
      <circle cx="12" cy="9" r="6" />
      <path d="M8.5 13.9L7 22l5-3 5 3-1.5-8.1" />
    </>,
  ),
  globe: I(
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" />
    </>,
  ),
  clock: I(
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </>,
  ),
  heart: I(<path d="M12 21s-8-4.6-8-11a4.5 4.5 0 0 1 8-2.9A4.5 4.5 0 0 1 20 10c0 6.4-8 11-8 11z" />),
  book: I(
    <>
      <path d="M4 19V5a2 2 0 0 1 2-2h14v16H6a2 2 0 0 0-2 2z" />
      <path d="M8 7h8M8 11h6" />
    </>,
  ),
  chat: I(<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z" />),
  layers: I(
    <>
      <path d="M12 3 2 8l10 5 10-5z" />
      <path d="M2 13l10 5 10-5" />
    </>,
  ),
  star: I(<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z" />),
  ball: I(
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7l4 3-1.5 5h-5L8 10z" />
    </>,
  ),
  food: I(
    <>
      <path d="M5 3v8a3 3 0 0 0 6 0V3M8 3v18" />
      <path d="M16 3c-2 2-2 7 0 9v9" />
    </>,
  ),
  bus: I(
    <>
      <rect x="4" y="3" width="16" height="15" rx="3" />
      <path d="M4 11h16M8 21v-3M16 21v-3" />
    </>,
  ),
  chart: I(
    <>
      <path d="M4 20V10M10 20V4M16 20v-7M22 20H2" />
    </>,
  ),
  steps: I(
    <>
      <path d="M3 20h5v-5h5v-5h5V5h3" />
    </>,
  ),
  check: I(
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M8 12.5l2.5 2.5L16 9.5" />
    </>,
  ),
  gift: I(
    <>
      <rect x="3" y="8" width="18" height="13" rx="2" />
      <path d="M12 8v13M3 12h18M12 8c-2-4-6-4-6-1s6 1 6 1 6 2 6-1-4-3-6 1z" />
    </>,
  ),
  phone: I(
    <path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2z" />,
  ),
  send: I(<path d="M21 3 3 10.5l7 2.5 2.5 7z M10 13l11-10" />),
  pin: I(
    <>
      <path d="M12 21s-7-6.3-7-12a7 7 0 0 1 14 0c0 5.7-7 12-7 12z" />
      <circle cx="12" cy="9" r="2.5" />
    </>,
  ),
}
