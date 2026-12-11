import { Link } from 'react-router-dom'
import Media from './Media'
import { useL } from '../i18n'

/** Ustoz sahifasi manzili */
export const teacherPath = (i) => `/ustozlar/${i}`

/**
 * Ustozlar kartalari: rasm ustida ism, fan va "Batafsil →". Karta ustozning alohida sahifasini ochadi.
 *
 *   <TeacherGrid ids={[0, 1, 2, 3]} />
 *
 * ids — ko'rsatiladigan ustozlar tartib raqamlari (bo'lmasa — hammasi)
 */
export function TeacherGrid({ ids }) {
  const { L } = useL()
  const list = ids ?? L.teach.map((_, i) => i)
  return (
    <div className="tchs">
      {list.map((i) => {
        const t = L.teach[i]
        return (
          <Link className="tch" key={i} to={teacherPath(i)}>
            <Media slot={`t${i}`} hint={t.n} nolabel />
            <span className="tch-cap">
              <b>{t.n}</b>
              {t.s && <span>{t.s}</span>}
              <em>
                {L.teachers.more} <span aria-hidden="true">→</span>
              </em>
            </span>
          </Link>
        )
      })}
    </div>
  )
}

/**
 * Maktab ma'muriyati: rasm, ism va lavozim. Kartalar bosilmaydi.
 *
 *   <AdminGrid />   — ro'yxat locales/*.js dagi L.admin dan olinadi: { n, r, slot }
 *   null — hali to'ldirilmagan katak (kompyuterda joyi saqlanadi, telefonda yashiriladi)
 */
export function AdminGrid() {
  const { L } = useL()
  return (
    <div className="tchs">
      {(L.admin || []).map((a, i) =>
        !a ? (
          <div className="tch-empty" key={`e${i}`} aria-hidden="true" />
        ) : (
          <div className="tch tch-static" key={a.slot}>
            <Media slot={a.slot} hint={a.n} nolabel />
            <span className="tch-cap">
              <b>{a.n}</b>
              <span>{a.r}</span>
            </span>
          </div>
        ),
      )}
    </div>
  )
}
