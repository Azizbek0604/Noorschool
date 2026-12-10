import { useState } from 'react'
import { motion } from 'framer-motion'
import PageHero from '../components/PageHero'
import SplitText from '../components/SplitText'
import { TeacherGrid, TeacherModal, useTeacherModal } from '../components/Teachers'
import { TEACH_F, FILT } from '../data/content'
import { useL } from '../i18n'

export default function Teachers() {
  const { t, L } = useL()
  const T = L.teachers
  const [f, setF] = useState('all')
  const tm = useTeacherModal()
  const ids = TEACH_F.map((k, i) => (f === 'all' || k === f ? i : -1)).filter((i) => i >= 0)
  return (
    <>
      <PageHero
        k="teachers"
        slot="h-teach"
        hint="Ustozlar jamoasi surati"
        crumb={t('nav.teachers')}
        cta2={{ scroll: '#jamoa' }}
        icons={['medal', 'star']}
      />
      <section id="jamoa">
        <div className="w">
          <div className="filters" role="group" aria-label={T.filterAria}>
            {FILT.map((k) => (
              <button key={k} type="button" aria-pressed={f === k} onClick={() => setF(k)}>
                {f === k && (
                  <motion.span
                    layoutId="fpill"
                    className="fpill"
                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                  />
                )}
                {L.filt[k]}
              </button>
            ))}
          </div>
          <TeacherGrid ids={ids} onOpen={tm.open} />
          <p className="fine">{T.note}</p>
        </div>
      </section>
      <TeacherModal index={tm.idx} onClose={tm.close} />
      <section className="dark">
        <div className="w split">
          <div>
            <div className="kicker">{T.hireK}</div>
            <SplitText className="h-l" style={{ marginBottom: 24 }} text={T.hireT} />
            <p className="lead">{T.hireP}</p>
          </div>
          <div className="stats" style={{ gridTemplateColumns: '1fr 1fr', rowGap: 44 }}>
            {T.kpi.map(([b, s], i) => (
              <div
                key={i}
                className="stat"
                style={{
                  borderColor: 'var(--line-d)',
                  ...(i === 2 ? { borderInlineStart: 0, paddingInlineStart: 0 } : {}),
                }}
              >
                <b style={{ color: 'var(--gold-l)' }}>{b}</b>
                <span style={{ color: 'rgba(245,241,232,.7)' }}>{s}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
