import { useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { useL } from '../i18n'
import Media from '../components/Media'
import SplitText from '../components/SplitText'
import { DAY } from '../data/content'
import { ScrollTrigger, useGSAP, RM } from '../lib/gsap'

export default function DayTimeline() {
  const ref = useRef(null)
  const { t, L } = useL()
  const [act, setAct] = useState(0)
  useGSAP(
    () => {
      if (RM) return
      gsap_slots(ref.current, setAct)
    },
    { scope: ref },
  )
  return (
    <section ref={ref} className="dark">
      <div className="w day">
        <div className="day-media">
          <AnimatePresence initial={false}>
            <motion.div
              key={act}
              style={{ position: 'absolute', inset: 0 }}
              initial={{ opacity: 0, scale: 1.08 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.7, ease: [0.2, 0.8, 0.2, 1] }}
            >
              <Media slot={DAY[act].slot} hint={DAY[act].hint} style={{ '--pos': DAY[act].pos }} />
            </motion.div>
          </AnimatePresence>
        </div>
        <div>
          <div className="kicker">{t('day.kicker')}</div>
          <SplitText className="h-l" style={{ marginBottom: 40 }} text={t('day.title')} />
          <div className="day-list">
            {DAY.map((s, i) => (
              <div key={s.time} className={`slot${act === i || RM ? ' act' : ''}`} data-i={i}>
                <time>{s.time}</time>
                <div>
                  <h3>{L.day.items[i].t}</h3>
                  <p className="muted">{L.day.items[i].d}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function gsap_slots(root, setAct) {
  root.querySelectorAll('.slot').forEach((s, i) => {
    ScrollTrigger.create({
      trigger: s,
      start: 'top 60%',
      end: 'bottom 60%',
      onToggle: (self) => self.isActive && setAct(i),
    })
  })
}
