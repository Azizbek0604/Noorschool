import Media from './Media'

/** Lokal fayldagi yangiliklar ro'yxatini kartalar uchun qulay ko'rinishga keltiradi. */
export const toNewsItems = (news, tags = []) =>
  news.map(([date, title, text], i) => ({ i, date, title, text, tag: tags[i] }))

/**
 * Yangilik kartasi (Yangiliklar sahifasi va bosh sahifa uchun bir xil).
 *
 *   <NewsCard n={item} readLabel="O'qish" onOpen={setOpen} />
 *
 * n      — toNewsItems() qaytargan element
 * onOpen — rasm yoki "O'qish" bosilganda shu element bilan chaqiriladi
 */
export default function NewsCard({ n, readLabel, onOpen }) {
  const open = () => onOpen(n)
  return (
    <article className="bc">
      <button type="button" className="bc-img" onClick={open} aria-label={n.title}>
        <Media slot={`n${n.i}`} nolabel />
        {n.tag && <span className="bc-tag">{n.tag}</span>}
      </button>
      <div className="bc-body">
        <time className="bc-date">{n.date}</time>
        <h3>{n.title}</h3>
        <button type="button" className="bc-more" onClick={open}>
          {readLabel} <span aria-hidden="true">→</span>
        </button>
      </div>
    </article>
  )
}
