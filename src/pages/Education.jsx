import { useCallback, useState } from 'react'
import PageHero from '../components/PageHero'
import Lightbox from '../components/Lightbox'
import Media from '../components/Media'
import Reveal from '../components/Reveal'
import SplitText from '../components/SplitText'
import { CheckList } from '../components/Icons'
import { useL } from '../i18n'

const LEVEL_SLOTS = [
  ['l1', 'Boshlang‘ich sinf'],
  ['l2', 'O‘rta sinf'],
  ['l3', 'Yuqori sinf'],
]
const ic = (d) => (
  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#F1CF5B" strokeWidth="2">
    {d}
  </svg>
)
const TRACK_ICONS = [
  ic(<path d="M4 20L10 12l4 4 6-10" />),
  ic(<path d="M4 6h16v10H8l-4 4z" />),
  ic(
    <>
      <path d="M9 3h6M10 3v6L4.5 19a1.5 1.5 0 001.3 2h12.4a1.5 1.5 0 001.3-2L14 9V3" />
      <path d="M7 15h10" />
    </>,
  ),
  ic(
    <>
      <path d="M12 3v18M3 12h18" />
      <circle cx="12" cy="12" r="9" />
    </>,
  ),
  ic(
    <>
      <rect x="4" y="4" width="16" height="16" rx="3" />
      <path d="M9 9h6v6H9z" />
    </>,
  ),
  ic(<path d="M4 19V5a2 2 0 012-2h12v18H6a2 2 0 01-2-2z" />),
]

export default function Education() {
  const { t, L } = useL()
  const E = L.edu
  const [vid, setVid] = useState(null)
  const closeVid = useCallback(() => setVid(null), [])
  return (
    <>
      <PageHero
        k="edu"
        slot="h-edu"
        hint="Dars jarayoni, keng kadr"
        crumb={t('nav.edu')}
        cta2={{ scroll: '#reja' }}
        icons={['clock', 'chat', 'layers']}
      />
      <section>
        <div className="w">
          <Reveal className="levels">
            {E.levels.map(([g, tt, d], i) => (
              <article className="lvl" data-rv key={i}>
                <Media className="light" slot={LEVEL_SLOTS[i][0]} hint={LEVEL_SLOTS[i][1]} />
                <div className="bd">
                  <span className="g">{g}</span>
                  <h3 className="h-s">{tt}</h3>
                  <p className="muted">{d}</p>
                </div>
              </article>
            ))}
          </Reveal>
        </div>
      </section>
      <section className="dark" id="reja">
        <div className="w">
          <div className="kicker">{E.tracksK}</div>
          <SplitText className="h-l" style={{ marginBottom: 56 }} text={E.tracksT} />
          <Reveal className="tracks2" stagger={0.06}>
            {E.tracks.map(([tt, d, m], i) => (
              <div className="tr2" data-rv key={i}>
                <div className="ic">{TRACK_ICONS[i]}</div>
                <h3 className="h-s">{tt}</h3>
                <p className="muted">{d}</p>
                <span className="meta">{m}</span>
              </div>
            ))}
          </Reveal>
        </div>
      </section>
      <section>
        <div className="w split top">
          <div>
            <div className="kicker">{E.reportK}</div>
            <h2 className="h-m" style={{ marginBottom: 24 }}>
              {E.reportT}
            </h2>
            <p className="lead">{E.reportP}</p>
            <CheckList items={E.report} />
          </div>
          <div className="pvids">
            <div className="pvids-head">
              <span className="pvids-k">{E.parentsK}</span>
              <b>{E.parentsH}</b>
            </div>
            <div className="pvids-row">
              {(E.parents || []).map((cap, i) => (
                <button
                  type="button"
                  className="pvid"
                  key={i}
                  onClick={() => setVid(i)}
                  aria-label={`${cap} — ${E.parentsPlay}`}
                >
                  <Media slot={`p${i + 1}`} hint={cap} nolabel />
                  <span className="pvid-cap">
                    <i aria-hidden="true">▶</i>
                    {cap}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>
      <Lightbox
        slot={vid != null ? `p${vid + 1}` : null}
        hint={vid != null ? E.parents[vid] : ''}
        onClose={closeVid}
      />
    </>
  )
}
