import PageHero from '../components/PageHero'
import Media from '../components/Media'
import Reveal from '../components/Reveal'
import SplitText from '../components/SplitText'
import { CheckList } from '../components/Icons'
import { useL } from '../i18n'

export default function About() {
  const { t, L } = useL()
  const A = L.about
  return (
    <>
      <PageHero
        k="about"
        slot="h-about"
        hint="Maktab binosi yoki jamoa surati"
        crumb={t('nav.about')}
        cta2={{ to: '/ustozlar' }}
        icons={['student', 'medal', 'heart']}
      />
      <section>
        <div className="w split">
          <Reveal>
            <div data-rv className="kicker">
              {A.missionK}
            </div>
            <h2 data-rv className="h-m" style={{ marginBottom: 24 }}>
              {A.missionT}
            </h2>
            <p data-rv className="lead">
              {A.missionP}
            </p>
          </Reveal>
          <Media className="rmedia ar45" slot="h-mission" hint="Dars jarayoni, yaqin kadr" />
        </div>
      </section>
      <section className="dark">
        <div className="w">
          <div className="kicker">{A.valsK}</div>
          <SplitText className="h-l" style={{ marginBottom: 56 }} text={A.valsT} />
          <Reveal className="vals">
            {A.vals.map(([n, tt, d]) => (
              <div className="val" data-rv key={tt}>
                <span className="n">{n}</span>
                <div>
                  <h3>{tt}</h3>
                  <p className="muted">{d}</p>
                </div>
              </div>
            ))}
          </Reveal>
        </div>
      </section>
      <section>
        <div className="w split top">
          <div className="rmedia ar45">
            <Media slot="h-director" hint="Direktor portreti — Guli Bahtiyorova" style={{ height: '100%' }} />
          </div>
          <Reveal>
            <div data-rv className="kicker">
              {A.dirK}
            </div>
            <p
              data-rv
              className="statement"
              style={{ fontSize: 'clamp(26px,2.6vw,40px)', maxWidth: 'none', marginBottom: 28 }}
            >
              {A.dirQ}
            </p>
            <p data-rv className="lead" style={{ marginBottom: 18 }}>
              {A.dirP1}
            </p>
            <p data-rv className="lead">
              {A.dirP2}
            </p>
            <div data-rv className="sig" style={{ marginTop: 32 }}>
              <div>
                <b>{t('statement.name')}</b>
                <br />
                <span className="muted">{A.dirName}</span>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
      <section style={{ paddingTop: 0 }}>
        <div className="w split top">
          <div>
            <div className="kicker">{A.docsK}</div>
            <h2 className="h-m" style={{ marginBottom: 28 }}>
              {A.docsT}
            </h2>
            <CheckList items={A.docs} />
          </div>
          <div>
            <div className="kicker">{A.pathK}</div>
            <Reveal className="tl">
              {A.path.map(([b, p]) => (
                <div data-rv key={b}>
                  <b>{b}</b>
                  <p className="muted">{p}</p>
                </div>
              ))}
            </Reveal>
            <p className="fine">{A.pathNote}</p>
          </div>
        </div>
      </section>
    </>
  )
}
