import PageHero from '../components/PageHero'
import { SCHOOL } from '../config'
import NewsCard, { toNewsItems } from '../components/NewsCard'
import NewsReader from '../components/NewsReader'
import { STAT_ICONS } from '../components/HeroBits'
import { scrollTo } from '../lib/lenis'
import { useL } from '../i18n'
import { useCallback, useMemo, useState } from 'react'

const TOPIC_ICONS = ['medal', 'star', 'chat']

export default function News() {
  const { t, L } = useL()
  const tg = SCHOOL.telegram ? { href: `https://t.me/${SCHOOL.telegram}` } : { scroll: '#royxat' }
  const topics = L.ph.news.topics || []
  const P = L.newsPage
  const [q, setQ] = useState('')
  const [open, setOpen] = useState(null)
  const close = useCallback(() => setOpen(null), [])

  /* Qidiruv: sarlavha, matn va yorliq bo'yicha (katta-kichik harf farqsiz) */
  const items = useMemo(() => {
    const s = q.trim().toLocaleLowerCase()
    return toNewsItems(L.news, P.tags).filter(
      (n) => !s || [n.title, n.text, n.tag].join(' ').toLocaleLowerCase().includes(s),
    )
  }, [L.news, P.tags, q])

  /* Birinchi ekrandagi mavzu kartalari — ro'yxatga olib boradi */
  const panel = (
    <div className="ph2-panel ph2-quick ph2-topics">
      {topics.map(([title, desc], i) => (
        <button type="button" className="ph2-q" key={i} onClick={() => scrollTo('#royxat')}>
          <span className="hs-ic">{STAT_ICONS[TOPIC_ICONS[i]]}</span>
          <span>
            <b>{title}</b>
            <small>{desc}</small>
          </span>
          <i className="ph2-arr" aria-hidden="true">
            ↓
          </i>
        </button>
      ))}
    </div>
  )

  return (
    <>
      <PageHero
        k="news"
        slot="h-news"
        hint="Tadbirdan lavha"
        crumb={t('nav.news')}
        cta1={tg}
        cta2={{ scroll: '#royxat' }}
        extra={panel}
      />
      <section id="royxat" className="blog">
        <div className="w">
          <label className="blog-search">
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" />
            </svg>
            <input
              type="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder={P.search}
              aria-label={P.search}
            />
          </label>
          {items.length ? (
            <div className="blog-grid">
              {items.map((n) => (
                <NewsCard key={n.i} n={n} readLabel={P.read} onOpen={setOpen} />
              ))}
            </div>
          ) : (
            <p className="blog-empty muted">{P.empty}</p>
          )}
        </div>
      </section>
      <NewsReader item={open} onClose={close} />
    </>
  )
}
