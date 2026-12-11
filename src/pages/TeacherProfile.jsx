import { useParams } from 'react-router-dom'
import Media from '../components/Media'
import Btn from '../components/Btn'
import Reveal from '../components/Reveal'
import NotFound from './NotFound'
import { TEACHERS_PER_PAGE } from '../data/content'
import { useL } from '../i18n'

/** Bitta ustozning sahifasi: /ustozlar/:id */
export default function TeacherProfile() {
  const { id } = useParams()
  const { L } = useL()
  const T = L.teachers
  const t = /^\d+$/.test(id) ? L.teach[Number(id)] : null
  if (!t) return <NotFound />
  /* Orqaga — ustoz turgan sahifaga */
  const listPage = Math.floor(Number(id) / TEACHERS_PER_PAGE) + 1
  const backTo = listPage > 1 ? `/ustozlar?sahifa=${listPage}#jamoa` : '/ustozlar#jamoa'

  const bio = Array.isArray(t.b) ? t.b : [t.b]
  /* Ma'lumot bloki: bo'sh qatorlar ko'rsatilmaydi; ro'yxat bo'lsa — qatorma-qator */
  const rows = [
    [T.labels.cert, t.cert],
    [T.labels.work, t.work],
    [T.labels.edu, t.e],
    [T.labels.lang, t.lang],
    [T.labels.ach, t.c],
    [T.labels.spec, t.spec || t.s],
  ].filter(([, v]) => (Array.isArray(v) ? v.length : v))

  return (
    <section className="tp">
      <div className="w tp-grid">
        <div className="tp-photo">
          <Media slot={`t${id}`} hint={t.n} nolabel eager />
        </div>
        <Reveal className="tp-body" stagger={0.06}>
          <h1 data-rv>{t.n}</h1>
          {t.s && (
            <p className="tp-subject" data-rv>
              {t.s}
            </p>
          )}
          {bio.map((p, k) => (
            <p className="tp-text" data-rv key={k}>
              {p}
            </p>
          ))}
          <dl className="tp-info" data-rv>
            {rows.map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>
                  {Array.isArray(v) ? (
                    <ul>
                      {v.map((x, j) =>
                        Array.isArray(x) ? (
                          <li key={j}>
                            <b>{x[0]}</b>
                            <span>{x[1]}</span>
                          </li>
                        ) : (
                          <li key={j}>{x}</li>
                        ),
                      )}
                    </ul>
                  ) : (
                    v
                  )}
                </dd>
              </div>
            ))}
          </dl>
          <div data-rv>
            <Btn to={backTo} variant="line">
              <span aria-hidden="true">←</span> {T.back}
            </Btn>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
