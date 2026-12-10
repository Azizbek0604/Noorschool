import { useRef } from 'react'
import { Link } from 'react-router-dom'
import Media from '../components/Media'
import Btn from '../components/Btn'
import Bidi from '../components/Bidi'
import { gsap, useGSAP, RM } from '../lib/gsap'
import { rich, StatValue, STAT_ICONS as IC } from '../components/HeroBits'
import { useL } from '../i18n'

const STAT_ICONS = [IC.student, IC.medal, IC.globe]

/** Bosh ekran: qabul belgisi, motivatsion sarlavha (almashib turuvchi so'z), tugmalar va natijalar paneli. */
export default function Hero() {
  const { t, L } = useL()
  const H = L.hero2
  const ref = useRef(null)

  useGSAP(
    () => {
      if (RM) return
      const tl = gsap.timeline({ delay: 0.35, defaults: { ease: 'power4.out' } })
      tl.from('.h2-badge', { y: 20, opacity: 0, duration: 0.8 })
        .from('.h2-title .ln > span', { yPercent: 110, duration: 1.1, stagger: 0.1 }, '-=0.5')
        .from(
          '.h2-sub, .h2-acts, .h2-motto',
          { y: 24, opacity: 0, duration: 0.9, stagger: 0.08, ease: 'power3.out' },
          '-=0.7',
        )
        .from('.h2-stats', { y: 40, opacity: 0, duration: 1, ease: 'power3.out' }, '-=0.6')
        .from('.h2-stat', { y: 20, opacity: 0, duration: 0.7, stagger: 0.1, ease: 'power3.out' }, '-=0.7')
      gsap.fromTo('.hero2 > .media', { scale: 1.12 }, { scale: 1, duration: 2.2, ease: 'power3.out' })
      gsap.to('.hero2 > .media', {
        yPercent: 14,
        ease: 'none',
        scrollTrigger: { trigger: ref.current, start: 'top top', end: 'bottom top', scrub: true },
      })
      gsap.to('.h2-inner', {
        y: -60,
        opacity: 0.3,
        ease: 'none',
        scrollTrigger: { trigger: ref.current, start: 'center center', end: 'bottom top', scrub: true },
      })
    },
    { scope: ref },
  )

  return (
    <section ref={ref} className="hero2">
      <Media
        eager
        slot="hero"
        hint="Bosh video yoki rasm: maktab binosi, dars yoki o‘quvchilar (gorizontal, 1920×1080)"
      />
      <div className="h2-shade" />
      <div className="w h2-inner">
        <div className="h2-copy">
          <span className="h2-badge">
            <i />
            <span>
              <Bidi text={H.badge} />
            </span>
          </span>
          <h1 className="h2-title">
            <span className="ln">
              <span>{H.h1a}</span>
            </span>
            <span className="ln rot">
              <span>
                <em>{H.word}</em>
                {H.h1b && <> {H.h1b}</>}
              </span>
            </span>
          </h1>
          <p className="h2-sub">{rich(H.sub)}</p>
          <div className="h2-acts">
            <Btn to="/qabul#ariza" arrow>
              {H.cta1}
            </Btn>
            <Link className="h2-link" to="/natijalar">
              {H.cta2}
              <span aria-hidden="true">↓</span>
            </Link>
          </div>
          <p className="h2-motto">
            <span aria-hidden="true">✦</span>
            {H.motto}
          </p>
        </div>
        <div className="h2-stats">
          {H.stats.map(([v, label, sub], i) => (
            <div className="h2-stat" key={i}>
              <span className="hs-ic" aria-hidden="true">
                {STAT_ICONS[i]}
              </span>
              <StatValue value={v} delay={1.2 + i * 0.15} />
              <strong>{label}</strong>
              <small>{sub}</small>
            </div>
          ))}
        </div>
      </div>
      <span className="sr-only">{t('hero.h1')}</span>
    </section>
  )
}
