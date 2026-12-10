import { useCallback, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import PageHero from '../components/PageHero'
import Media from '../components/Media'
import Lightbox from '../components/Lightbox'
import Reveal from '../components/Reveal'
import SplitText from '../components/SplitText'
import { useL } from '../i18n'
import { MOMENTS } from '../data/content'

export default function Life() {
  const { t, L } = useL()
  const F = L.life
  const [day, setDay] = useState(0)
  const [shot, setShot] = useState(null)
  const closeShot = useCallback(() => setShot(null), [])
  const stepShot = useCallback(
    (d) => setShot((o) => (o == null ? o : (o + d + MOMENTS.length) % MOMENTS.length)),
    [],
  )
  return (
    <>
      <PageHero
        k="life"
        slot="h-life"
        hint="Tanaffus, hovli, quvnoq bolalar"
        crumb={t('nav.life')}
        cta2={{ scroll: '#menyu' }}
        icons={['ball', 'food', 'clock']}
      />
      <section>
        <div className="w">
          <div className="kicker">{F.clubsK}</div>
          <SplitText className="h-l" style={{ marginBottom: 48 }} text={F.clubsT} />
          <Reveal className="clubs" stagger={0.05}>
            {F.clubs.map(([tt, g], i) => (
              <div className="club" data-rv key={i}>
                <Media slot={`c${i + 1}`} hint={tt} nolabel />
                <div className="t">
                  <b>{tt}</b>
                  <small>{g}</small>
                </div>
              </div>
            ))}
          </Reveal>
        </div>
      </section>
      <section id="lavhalar" style={{ paddingTop: 0 }}>
        <div className="w">
          <div className="kicker">{F.momentsK}</div>
          <SplitText className="h-l" style={{ marginBottom: 48 }} text={F.momentsT} />
          <Reveal className="moments" stagger={0.06}>
            {MOMENTS.map((m, i) => (
              <button
                type="button"
                className="moment"
                data-rv
                key={m.slot}
                style={{ gridArea: m.area }}
                onClick={() => setShot(i)}
                aria-label={F.moments[i]}
              >
                <Media slot={m.slot} hint={F.moments[i]} nolabel />
                <span className="moment-cap">{F.moments[i]}</span>
              </button>
            ))}
          </Reveal>
        </div>
      </section>
      <section className="dark">
        <div className="w">
          <div className="hz-head">
            <div>
              <div className="kicker">{F.calK}</div>
              <SplitText className="h-l" text={F.calT} />
            </div>
          </div>
          <Reveal className="cal">
            {F.events.map(([d, m, tt, p, pill], i) => (
              <div className="ev" data-rv key={i}>
                <div className="d">
                  <b>{d}</b>
                  <span>{m}</span>
                </div>
                <div>
                  <h3>{tt}</h3>
                  <p className="muted">{p}</p>
                </div>
                <span className="pill">{pill}</span>
              </div>
            ))}
          </Reveal>
          <p className="fine">{F.calNote}</p>
        </div>
      </section>
      <section id="menyu">
        <div className="w">
          <div className="hz-head">
            <div>
              <div className="kicker">{F.menuK}</div>
              <SplitText className="h-l" text={F.menuT} />
            </div>
            {F.menuP && (
              <p className="muted" style={{ maxWidth: '40ch' }}>
                {F.menuP}
              </p>
            )}
          </div>
          <div className="tabs" role="tablist">
            {F.menu.map(([d], i) => (
              <button key={i} type="button" role="tab" aria-selected={i === day} onClick={() => setDay(i)}>
                {i === day && (
                  <motion.span
                    layoutId="tpill"
                    className="tpill"
                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                  />
                )}
                {d}
              </button>
            ))}
          </div>
          <AnimatePresence mode="wait">
            <motion.div
              key={day}
              className="menu-day"
              role="tabpanel"
              initial="h"
              animate="s"
              exit="h"
              variants={{ s: { transition: { staggerChildren: 0.06 } } }}
            >
              {F.menu[day][1].map((v, k) => (
                <motion.div
                  className="meal"
                  key={k}
                  variants={{ h: { opacity: 0, y: 16 }, s: { opacity: 1, y: 0 } }}
                >
                  <small>{F.meals[k]}</small>
                  <b>{v}</b>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>
      <Lightbox
        slot={shot != null ? MOMENTS[shot].slot : null}
        hint={shot != null ? F.moments[shot] : ''}
        onClose={closeShot}
        onStep={stepShot}
      />
    </>
  )
}
