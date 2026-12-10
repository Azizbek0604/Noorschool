import { useRef } from 'react'
import PageHero from '../components/PageHero'
import Media from '../components/Media'
import Reveal from '../components/Reveal'
import SplitText from '../components/SplitText'
import CountUp from '../components/CountUp'
import { gsap, useGSAP, RM } from '../lib/gsap'
import { useL } from '../i18n'

/* IELTS o'rtacha bali yillar bo'yicha (namuna) */
const BARS = [
  ['6.1', 56, 2022],
  ['6.4', 66, 2023],
  ['6.6', 74, 2024],
  ['6.8', 84, 2025],
  ['7.0', 94, 2026],
]
const UNI_N = [10, 100, 20]

function Chart() {
  const ref = useRef(null)
  useGSAP(
    () => {
      if (RM) return
      gsap.from('.bar', {
        scaleY: 0,
        duration: 1.4,
        ease: 'power4.out',
        stagger: 0.12,
        scrollTrigger: { trigger: ref.current, start: 'top 80%', once: true },
      })
      gsap.from('.colm b', {
        opacity: 0,
        y: 20,
        duration: 0.8,
        stagger: 0.12,
        delay: 0.5,
        scrollTrigger: { trigger: ref.current, start: 'top 80%', once: true },
      })
    },
    { scope: ref },
  )
  return (
    <div ref={ref} className="chart" dir="ltr">
      {BARS.map(([v, h, y]) => (
        <div className="colm" key={y}>
          <b>{v}</b>
          <div className="bar" style={{ height: `calc((100% - 80px) * ${h / 100})`, flexShrink: 0 }} />
          <span>{y}</span>
        </div>
      ))}
    </div>
  )
}

export default function Results() {
  const { t, L, rtl } = useL()
  const R = L.results
  return (
    <>
      <PageHero
        k="results"
        slot="h-res"
        hint="Bitiruvchilar yoki taqdirlash marosimi"
        crumb={t('nav.results')}
        cta2={{ scroll: '#faxr' }}
        icons={['gift', 'globe', 'medal']}
      />
      <section className="dark">
        <div className="w split top">
          <div>
            <div className="kicker">{R.chartK}</div>
            <SplitText className="h-l" style={{ marginBottom: 22 }} text={R.chartT} />
            <p className="lead">{R.chartP}</p>
            <p className="fine">{t('common.sample')}</p>
          </div>
          <Chart />
        </div>
      </section>
      <section>
        <div className="w">
          <div className="kicker">{R.uniK}</div>
          <SplitText className="h-l" style={{ marginBottom: 48 }} text={R.uniT} />
          <Reveal className="unis">
            {UNI_N.map((n, i) => (
              <div className="uni" data-rv key={i}>
                <CountUp to={n} suffix="+" style={{ direction: 'ltr', textAlign: rtl ? 'right' : 'left' }} />
                <span className="muted">{R.unis[i]}</span>
              </div>
            ))}
          </Reveal>
        </div>
      </section>
      <section id="faxr" style={{ paddingTop: 0 }}>
        <div className="w">
          <div className="kicker">{R.fameK}</div>
          <SplitText className="h-l" style={{ marginBottom: 48 }} text={R.fameT} />
          <Reveal className="fame">
            {R.fame.map(([sc, d, name], i) => (
              <div className="st" data-rv key={i}>
                <Media slot={`s${i + 1}`} hint={name || R.student} nolabel />
                <b>{name || R.student}</b>
                <span className="score">{sc}</span>
                {d && <span className="muted">{d}</span>}
              </div>
            ))}
          </Reveal>
        </div>
      </section>
    </>
  )
}
