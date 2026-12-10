import { useRef } from 'react'
import { Link } from 'react-router-dom'
import Media from './Media'
import SplitText from './SplitText'
import { gsap, useGSAP, RM } from '../lib/gsap'
import { useL } from '../i18n'
import { scrollTo } from '../lib/lenis'

export default function PageHead({ slot, hint, crumb, title, text, short }) {
  const ref = useRef(null)
  const { t } = useL()
  useGSAP(
    () => {
      if (RM) return
      gsap.fromTo('.media', { scale: 1.15 }, { scale: 1, duration: 1.8, ease: 'power3.out' })
      gsap.to('.media', {
        yPercent: 18,
        ease: 'none',
        scrollTrigger: { trigger: ref.current, start: 'top top', end: 'bottom top', scrub: true },
      })
      gsap.from('.ph-cue', { opacity: 0, duration: 1, delay: 1 })
      gsap.from('.crumbs, .grid > p', {
        opacity: 0,
        y: 24,
        duration: 1,
        delay: 0.35,
        ease: 'power3.out',
        stagger: 0.1,
      })
    },
    { scope: ref },
  )
  return (
    <header ref={ref} className={`ph-head${short ? ' short' : ''}`}>
      <Media slot={slot} hint={hint} />
      <div className="w">
        <div className="crumbs">
          <Link to="/">{t('nav.home')}</Link>
          <span>/</span>
          <span>{crumb}</span>
        </div>
        <div className={text ? 'grid' : ''}>
          <SplitText as="h1" className="h-xl" text={title} onScroll={false} delay={0.15} />
          {text && <p>{text}</p>}
        </div>
      </div>
      <button
        type="button"
        className="ph-cue"
        aria-label={t('hero.cue')}
        onClick={() => scrollTo(ref.current.offsetHeight, { offset: 0 })}
      >
        <span>{t('hero.cue')}</span>
        <i />
      </button>
    </header>
  )
}
