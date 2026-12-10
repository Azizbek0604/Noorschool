import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import SplitText from '../components/SplitText'
import Btn from '../components/Btn'
import Faq from '../components/Faq'
import { CheckList } from '../components/Icons'
import { AdmissionForm } from '../components/Forms'
import { useL } from '../i18n'

const GRANT_P = ['100%', '50%', '15%', '10%']

export default function Admissions() {
  const { t, L } = useL()
  const A = L.adm
  return (
    <>
      <PageHero
        k="adm"
        slot="h-adm"
        hint="Birinchi qo‘ng‘iroq / maktab darvozasi"
        crumb={t('nav.admission')}
        cta1={{ scroll: '#ariza' }}
        cta2={{ scroll: '#narx' }}
        icons={['steps', 'clock', 'gift']}
      />
      <section className="dark">
        <div className="w">
          <Reveal className="steps">
            {A.steps.map(([tt, d], i) => (
              <div className="step" data-rv key={i}>
                <h3>{tt}</h3>
                <p className="muted">{d}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>
      <section id="narx">
        <div className="w">
          <div className="hz-head">
            <div>
              <div className="kicker">{A.priceK}</div>
              <SplitText className="h-l" text={A.priceT} />
            </div>
            <p className="muted" style={{ maxWidth: '42ch' }}>
              {A.priceP}
            </p>
          </div>
          <Reveal className="plans">
            {A.plans.map((p, i) => {
              const feat = i === 1
              return (
                <div className={`plan${feat ? ' feat' : ''}`} data-rv key={i}>
                  {feat && <span className="badge">{A.popular}</span>}
                  <span className={feat ? '' : 'muted'} style={feat ? { opacity: 0.75 } : undefined}>
                    {p.g}
                  </span>
                  <h3 className="h-s">{p.t}</h3>
                  <div className="price">
                    — {t('common.currency')} <small>{t('common.perMonth')}</small>
                  </div>
                  <ul>
                    {p.li.map((l) => (
                      <li key={l}>{l}</li>
                    ))}
                  </ul>
                  <Btn to="/qabul#ariza" variant={feat ? 'gold' : 'line'} arrow={feat}>
                    {A.applyBtn}
                  </Btn>
                </div>
              )
            })}
          </Reveal>
        </div>
      </section>
      <section className="dark">
        <div className="w">
          <div className="kicker">{A.grantK}</div>
          <SplitText className="h-l" style={{ marginBottom: 48 }} text={A.grantT} />
          <Reveal className="grants">
            {A.grants.map((p, i) => (
              <div className="grant" data-rv key={i}>
                <b>{GRANT_P[i]}</b>
                <p className="muted">{p}</p>
              </div>
            ))}
          </Reveal>
          <p className="fine">{A.grantNote}</p>
        </div>
      </section>
      <section id="ariza">
        <div className="w split top">
          <div>
            <div className="kicker">{A.docsK}</div>
            <h2 className="h-m" style={{ marginBottom: 12 }}>
              {A.docsT}
            </h2>
            <CheckList items={A.docs} />
          </div>
          <AdmissionForm />
        </div>
      </section>
      <section style={{ paddingTop: 0 }}>
        <div className="w faq">
          <div>
            <div className="kicker">{t('faqHome.kicker')}</div>
            <h2 className="h-m">{A.faqT}</h2>
          </div>
          <Faq items={L.faqAdm} />
        </div>
      </section>
    </>
  )
}
