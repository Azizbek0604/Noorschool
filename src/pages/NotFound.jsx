import { useRef } from 'react'
import Btn from '../components/Btn'
import { gsap, useGSAP, RM } from '../lib/gsap'
import { useL } from '../i18n'

export default function NotFound() {
  const { L } = useL()
  const N = L.notFound
  const ref = useRef(null)
  useGSAP(
    () => {
      if (RM) return
      gsap.from('.nf-code span', {
        yPercent: 110,
        duration: 1.1,
        ease: 'power4.out',
        stagger: 0.08,
        delay: 0.3,
      })
      gsap.from('.nf-body > *', {
        opacity: 0,
        y: 24,
        duration: 0.9,
        ease: 'power3.out',
        stagger: 0.08,
        delay: 0.6,
      })
    },
    { scope: ref },
  )
  return (
    <section ref={ref} className="nf dark">
      <div className="w">
        <div className="nf-code" aria-hidden="true">
          {N.code.split('').map((c, i) => (
            <span key={i}>{c}</span>
          ))}
        </div>
        <div className="nf-body">
          <h1 className="h-l">{N.title}</h1>
          <p className="lead">{N.text}</p>
          <div className="acts">
            <Btn to="/" arrow>
              {N.home}
            </Btn>
            <Btn to="/aloqa" variant="line">
              {N.contact}
            </Btn>
          </div>
        </div>
      </div>
    </section>
  )
}
