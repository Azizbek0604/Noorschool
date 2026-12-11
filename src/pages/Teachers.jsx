import PageHero from '../components/PageHero'
import SplitText from '../components/SplitText'
import { TeacherGrid } from '../components/Teachers'
import Reveal from '../components/Reveal'
import Pagination from '../components/Pagination'
import { useSearchParams } from 'react-router-dom'
import { scrollTo } from '../lib/lenis'
import { TEACHERS_PER_PAGE } from '../data/content'
import { useL } from '../i18n'

export default function Teachers() {
  const { t, L } = useL()
  const T = L.teachers
  const [params, setParams] = useSearchParams()
  const pages = Math.max(1, Math.ceil(L.teach.length / TEACHERS_PER_PAGE))
  const page = Math.min(pages, Math.max(1, Number(params.get('sahifa')) || 1))
  const start = (page - 1) * TEACHERS_PER_PAGE
  const ids = L.teach.slice(start, start + TEACHERS_PER_PAGE).map((_, k) => start + k)
  const goPage = (p) => {
    setParams(p === 1 ? {} : { sahifa: String(p) }, { replace: true })
    scrollTo('#jamoa')
  }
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
          <Reveal stagger={0.06} key={page}>
            <TeacherGrid ids={ids} />
          </Reveal>
          <Pagination page={page} pages={pages} onChange={goPage} />
        </div>
      </section>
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
