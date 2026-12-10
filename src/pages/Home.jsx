import { Link } from 'react-router-dom'
import Hero from '../sections/Hero'
import Statement from '../sections/Statement'
import Marquee from '../sections/Marquee'
import Programs from '../sections/Programs'
import DayTimeline from '../sections/DayTimeline'
import Quotes from '../sections/Quotes'
import Media from '../components/Media'
import Btn from '../components/Btn'
import Reveal from '../components/Reveal'
import SplitText from '../components/SplitText'
import CountUp from '../components/CountUp'
import Faq from '../components/Faq'
import NewsCard from '../components/NewsCard'
import { Icon } from '../components/Icons'
import { TeacherGrid, TeacherModal, useTeacherModal } from '../components/Teachers'
import { REASON_ICONS, STATS } from '../data/content'
import { useL } from '../i18n'

export default function Home() {
  const { t, L } = useL()
  const tm = useTeacherModal()
  const F = L.facilities
  return (
    <>
      <Hero />
      <Statement />
      <Marquee />

      <section>
        <div className="w">
          <div className="kicker">{t('why.kicker')}</div>
          <SplitText className="h-l" style={{ maxWidth: '15ch', marginBottom: 64 }} text={t('why.title')} />
          <Reveal className="reasons">
            {L.why.items.map((r, i) => (
              <div className="reason" data-rv key={i}>
                <Icon name={REASON_ICONS[i]} />
                <h3 className="h-s">{r.t}</h3>
                <p>{r.d}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      <Programs />

      <section>
        <div className="w">
          <div className="kicker">{t('stats.kicker')}</div>
          <Reveal className="stats">
            {STATS.map((s, i) => (
              <div className="stat" data-rv key={i}>
                <CountUp to={s.to} dec={s.dec} suffix={s.suffix} />
                <span>{L.stats.items[i]}</span>
              </div>
            ))}
          </Reveal>
          <p className="fine">{t('stats.note')}</p>
        </div>
      </section>

      <DayTimeline />

      <section>
        <div className="w">
          <div className="hz-head">
            <div>
              <div className="kicker">{F.kicker}</div>
              <SplitText className="h-l" style={{ maxWidth: '14ch' }} text={F.title} />
            </div>
            <Btn to="/hayot" variant="line">
              {F.btn}
            </Btn>
          </div>
          <Reveal className="bento" stagger={0.06}>
            <div className="bx c7 r3 wide" data-rv>
              <Media slot="b1" hint="Bino tashqi ko‘rinishi (3 qavat)" nolabel />
              <div className="cap">
                <b>{F.b1[0]}</b>
                <small>{F.b1[1]}</small>
              </div>
            </div>
            <div className="bx c5 r2" data-rv>
              <Media slot="b2" hint="Sinfxona, elektron doska" nolabel />
              <div className="cap">
                <b>{F.b2[0]}</b>
                <small>{F.b2[1]}</small>
              </div>
            </div>
            <div className="bx c5 txt" data-rv>
              <b>24/7</b>
              <span>{F.b24}</span>
            </div>
            <div className="bx c4 r2" data-rv>
              <Media slot="b3" hint="Kompyuter xonasi" nolabel />
              <div className="cap">
                <b>{F.b3}</b>
              </div>
            </div>
            <div className="bx c4 r2" data-rv>
              <Media slot="b4" hint="Kutubxona" nolabel />
              <div className="cap">
                <b>{F.b4}</b>
              </div>
            </div>
            <div className="bx c4 r2" data-rv>
              <Media slot="b5" hint="Oshxona yoki sport zali" nolabel />
              <div className="cap">
                <b>{F.b5}</b>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="dark">
        <div className="w">
          <div className="hz-head">
            <div>
              <div className="kicker">{t('teachersHome.kicker')}</div>
              <SplitText className="h-l" style={{ maxWidth: '13ch' }} text={t('teachersHome.title')} />
            </div>
            <Btn to="/ustozlar" arrow>
              {t('teachersHome.btn')}
            </Btn>
          </div>
          <TeacherGrid ids={[0, 1, 2, 3]} onOpen={tm.open} />
        </div>
      </section>
      <TeacherModal index={tm.idx} onClose={tm.close} />

      <Quotes />

      <section style={{ paddingTop: 0 }}>
        <div className="w">
          <div className="hz-head">
            <div>
              <div className="kicker">{t('newsHome.kicker')}</div>
              <h2 className="h-m">{t('newsHome.title')}</h2>
            </div>
            <Btn to="/yangiliklar" variant="line">
              {t('newsHome.btn')}
            </Btn>
          </div>
          <Reveal className="news">
            {L.news.slice(0, 3).map((n, i) => (
              <NewsCard key={i} n={n} i={i} />
            ))}
          </Reveal>
        </div>
      </section>

      <section style={{ paddingTop: 0 }}>
        <div className="w faq">
          <div>
            <div className="kicker">{t('faqHome.kicker')}</div>
            <h2 className="h-m">{t('faqHome.title')}</h2>
            <p className="muted" style={{ marginTop: 20 }}>
              {t('faqHome.notFound')}{' '}
              <Link to="/aloqa" style={{ color: 'var(--green)', fontWeight: 600 }}>
                {t('faqHome.writeUs')}
              </Link>
              .
            </p>
          </div>
          <Faq items={L.faq} />
        </div>
      </section>

      <section style={{ paddingTop: 0 }}>
        <div className="w">
          <Reveal className="cta">
            <Media slot="cta" hint="Baxtli o‘quvchilar guruhi" />
            <div className="in">
              <div>
                <h2 className="h-l" style={{ marginBottom: 20 }}>
                  {t('cta.title')}
                </h2>
                <p style={{ opacity: 0.85, maxWidth: '46ch' }}>{t('cta.text')}</p>
              </div>
              <div className="acts">
                <Btn to="/qabul#ariza" arrow>
                  {t('cta.btn')}
                </Btn>
                <Btn to="/aloqa" variant="line">
                  {t('cta.btn2')}
                </Btn>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
