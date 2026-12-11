import { useRef } from 'react'
import Media from '../components/Media'
import { useL } from '../i18n'
import { gsap, useGSAP, RM } from '../lib/gsap'

export default function Statement() {
  const ref = useRef(null)
  const { t } = useL()
  const TEXT = t('statement.text')
  useGSAP(
    () => {
      if (RM) {
        gsap.set('.wd', { opacity: 1 })
        return
      }
      gsap.to('.wd', {
        opacity: 1,
        stagger: 0.05,
        ease: 'none',
        scrollTrigger: { trigger: '.statement', start: 'top 80%', end: 'bottom 45%', scrub: true },
      })
    },
    { scope: ref },
  )
  return (
    <section ref={ref}>
      <div className="w st-grid">
        <p className="statement" aria-label={TEXT}>
          {TEXT.split(' ').map((w, i) => (
            <span key={i} className="wd" aria-hidden="true">
              {w}{' '}
            </span>
          ))}
        </p>
        <div className="sig">
          <Media slot="director" hint="Direktor surati — Guli Bahtiyorova" />
          <div>
            <b>{t('statement.name')}</b>
            <br />
            <span className="muted">{t('statement.role')}</span>
          </div>
        </div>
      </div>
    </section>
  )
}
