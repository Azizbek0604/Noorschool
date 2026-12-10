import { useRef } from 'react'
import { Link } from 'react-router-dom'
import Media from './Media'
import Btn from './Btn'
import Bidi from './Bidi'
import HeroArt from './HeroArt'
import { rich, StatValue, STAT_ICONS } from './HeroBits'
import { gsap, useGSAP, RM } from '../lib/gsap'
import { scrollTo } from '../lib/lenis'
import { useL } from '../i18n'

/* Ikkinchi tugma: sahifa ichidagi bo'limga silliq tushish, boshqa sahifa yoki tashqi havola */
function SecondCta({ cta, label }) {
  if (!cta) return null
  const inner = (
    <>
      {label}
      <span aria-hidden="true">{cta.scroll ? '↓' : '↗'}</span>
    </>
  )
  if (cta.scroll)
    return (
      <button type="button" className="h2-link" onClick={() => scrollTo(cta.scroll)}>
        {inner}
      </button>
    )
  if (cta.href)
    return (
      <a className="h2-link" href={cta.href} target="_blank" rel="noopener noreferrer">
        {inner}
      </a>
    )
  return (
    <Link className="h2-link" to={cta.to}>
      {inner}
    </Link>
  )
}

/**
 * Ichki sahifalar uchun to'liq ekranli bosh qism.
 * k — tarjimadagi ph.<k> kaliti; art — fon chizmasi; icons — natija belgilari;
 * extra — paneldagi maxsus mazmun (galereya teglari, yangilik kartasi, aloqa tugmalari).
 */
export default function PageHero({
  k,
  art,
  slot,
  hint,
  crumb,
  cta1 = { to: '/qabul#ariza' },
  cta2,
  icons = [],
  extra,
}) {
  const { t, L } = useL()
  const P = L.ph[k]
  const ref = useRef(null)
  useGSAP(
    () => {
      if (RM) return
      const tl = gsap.timeline({ delay: 0.3, defaults: { ease: 'power4.out' } })
      tl.from('.crumbs, .h2-badge', { y: 18, opacity: 0, duration: 0.8, stagger: 0.08 })
        .from('.h2-title .ln > span', { yPercent: 110, duration: 1.1, stagger: 0.1 }, '-=0.5')
        .from(
          '.h2-sub, .h2-acts',
          { y: 24, opacity: 0, duration: 0.9, stagger: 0.08, ease: 'power3.out' },
          '-=0.7',
        )
        .from('.ph2-panel', { y: 40, opacity: 0, duration: 1, ease: 'power3.out' }, '-=0.6')
        .from(
          '.ph2-panel > *',
          { y: 18, opacity: 0, duration: 0.7, stagger: 0.08, ease: 'power3.out' },
          '-=0.7',
        )
      gsap.from('.ph2-art svg > *', {
        opacity: 0,
        scale: 0.9,
        transformOrigin: '50% 50%',
        duration: 1.4,
        stagger: 0.04,
        ease: 'power3.out',
        delay: 0.2,
      })
      gsap.fromTo('.ph2 > .media', { scale: 1.12 }, { scale: 1, duration: 2.2, ease: 'power3.out' })
      gsap.to('.ph2-art', {
        yPercent: 12,
        rotate: 4,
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
    <section ref={ref} className={`hero2 ph2 ph2-${k}`}>
      <Media eager slot={slot} hint={hint} />
      <HeroArt name={art || k} />
      <div className="h2-shade" />
      <div className="w h2-inner">
        <div className="h2-copy">
          <div className="crumbs">
            <Link to="/">{t('nav.home')}</Link>
            <span>/</span>
            <span>{crumb}</span>
          </div>
          <span className="h2-badge">
            <i />
            <span>
              <Bidi text={P.badge} />
            </span>
          </span>
          <h1 className="h2-title">
            <span className="ln">
              <span>{P.a}</span>
            </span>
            <span className="ln">
              <span>
                <em>{P.w}</em>
                {P.b && <> {P.b}</>}
              </span>
            </span>
          </h1>
          <p className="h2-sub">{rich(P.sub)}</p>
          {(P.cta1 || P.cta2) && (
            <div className="h2-acts">
              {P.cta1 &&
                (cta1.href ? (
                  <a className="btn b-gold" href={cta1.href} target="_blank" rel="noopener noreferrer">
                    {P.cta1}
                    <span className="ar">↗</span>
                  </a>
                ) : cta1.scroll ? (
                  <Btn arrow onClick={() => scrollTo(cta1.scroll)}>
                    {P.cta1}
                  </Btn>
                ) : (
                  <Btn to={cta1.to} arrow>
                    {P.cta1}
                  </Btn>
                ))}
              <SecondCta cta={cta2} label={P.cta2} />
            </div>
          )}
        </div>
        {extra ||
          (P.stats && (
            <div className="h2-stats ph2-panel">
              {P.stats.map(([v, label, sub], i) => (
                <div className="h2-stat" key={i}>
                  <span className="hs-ic" aria-hidden="true">
                    {STAT_ICONS[icons[i]] || STAT_ICONS.star}
                  </span>
                  <StatValue value={v} delay={1.1 + i * 0.15} />
                  <strong>{label}</strong>
                  <small>{sub}</small>
                </div>
              ))}
            </div>
          ))}
      </div>
    </section>
  )
}
