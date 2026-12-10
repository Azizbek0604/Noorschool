import PageHero from '../components/PageHero'
import { SCHOOL } from '../config'
import Reveal from '../components/Reveal'
import NewsCard from '../components/NewsCard'
import { STAT_ICONS } from '../components/HeroBits'
import { scrollTo } from '../lib/lenis'
import { useL } from '../i18n'

const TOPIC_ICONS = ['medal', 'star', 'chat']

export default function News() {
  const { t, L } = useL()
  const tg = SCHOOL.telegram ? { href: `https://t.me/${SCHOOL.telegram}` } : { scroll: '#royxat' }
  const topics = L.ph.news.topics || []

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
      <section id="royxat">
        <div className="w">
          <Reveal className="news" style={{ rowGap: 56 }}>
            {L.news.map((n, i) => (
              <NewsCard key={i} n={n} i={i} />
            ))}
          </Reveal>
        </div>
      </section>
    </>
  )
}
