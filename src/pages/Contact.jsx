import PageHero from '../components/PageHero'
import Media from '../components/Media'
import Reveal from '../components/Reveal'
import SplitText from '../components/SplitText'
import { STAT_ICONS } from '../components/HeroBits'
import { FeedbackForm } from '../components/Forms'
import { SCHOOL, telHref } from '../config'
import { scrollTo } from '../lib/lenis'
import { useL } from '../i18n'

const ICONS = ['⏱', '🔒', '✓']

export default function Contact() {
  const { t, L } = useL()
  const C = L.contact
  const Q = L.ph.contact
  const [phoneB, addrB, tgB, igB] = C.boxes
  const phones = SCHOOL.phones || []
  const address = SCHOOL.address || addrB[1]

  /* Birinchi ekrandagi tezkor tugmalar */
  const quick = (
    <div className="ph2-panel ph2-quick">
      <div className="ph2-q">
        <span className="hs-ic">{STAT_ICONS.phone}</span>
        <span>
          <small>{Q.call}</small>
          {phones.map((p) => (
            <a key={p} className="ph2-tel" href={telHref(p)} dir="ltr">
              <b>{p}</b>
            </a>
          ))}
        </span>
      </div>
      <a
        className="ph2-q"
        href={SCHOOL.telegram ? `https://t.me/${SCHOOL.telegram}` : '#manzil'}
        target="_blank"
        rel="noopener noreferrer"
      >
        <span className="hs-ic">{STAT_ICONS.send}</span>
        <span>
          <small>{Q.tg}</small>
          <b dir="ltr">@{SCHOOL.telegram || 'noorschool'}</b>
        </span>
      </a>
      <button type="button" className="ph2-q" onClick={() => scrollTo('#manzil')}>
        <span className="hs-ic">{STAT_ICONS.pin}</span>
        <span>
          <small>{Q.addr}</small>
          <b>{address}</b>
        </span>
      </button>
    </div>
  )

  const boxes = [
    {
      label: phoneB[0],
      values: phones.length ? phones : [phoneB[1]],
      sub: phoneB[2],
      tel: phones.length > 0, // har bir raqam alohida qo'ng'iroq havolasi
      ltr: true,
    },
    { label: addrB[0], values: [address], sub: addrB[2], href: SCHOOL.mapLink },
    {
      label: tgB[0],
      values: [SCHOOL.telegram ? '@' + SCHOOL.telegram : tgB[1]],
      sub: tgB[2],
      href: SCHOOL.telegram && `https://t.me/${SCHOOL.telegram}`,
      ltr: true,
    },
    {
      label: igB[0],
      values: [SCHOOL.instagram ? '@' + SCHOOL.instagram : igB[1]],
      sub: igB[2],
      href: SCHOOL.instagram && `https://instagram.com/${SCHOOL.instagram}`,
      ltr: true,
    },
  ]
  return (
    <>
      <PageHero
        k="contact"
        slot="h-contact"
        hint="Maktab kirish qismi"
        crumb={t('nav.contact')}
        extra={quick}
      />
      <section id="manzil">
        <div className="w split top">
          <Reveal className="cgrid">
            {boxes.map((b, i) => {
              const Tag = b.href ? 'a' : 'div'
              return (
                <Tag
                  className={`cbox${b.href ? ' link' : ''}`}
                  data-rv
                  key={i}
                  {...(b.href
                    ? {
                        href: b.href,
                        target: b.href.startsWith('http') ? '_blank' : undefined,
                        rel: 'noopener noreferrer',
                      }
                    : {})}
                >
                  <small>{b.label}</small>
                  {b.values.map((v) =>
                    b.tel ? (
                      <a key={v} className="cbox-tel" href={telHref(v)} dir="ltr">
                        <b>{v}</b>
                      </a>
                    ) : (
                      <b key={v} dir={b.ltr ? 'ltr' : undefined}>
                        {v}
                      </b>
                    ),
                  )}
                  <span className="muted">{b.sub}</span>
                </Tag>
              )
            })}
          </Reveal>
          {SCHOOL.mapEmbed ? (
            <div className="rmedia ar43 mapbox">
              <iframe
                title={addrB[0]}
                src={SCHOOL.mapEmbed}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          ) : (
            <Media className="rmedia ar43 light" slot="map" hint="Xarita skrinshoti yoki bino surati" />
          )}
        </div>
      </section>
      <section className="dark" id="taklif">
        <div className="w feedback">
          <div>
            <div className="kicker">{C.fbK}</div>
            <SplitText className="h-l" style={{ marginBottom: 24 }} text={C.fbT} />
            <p className="lead">{C.fbP}</p>
            <div className="fb-points">
              {C.points.map(([b, p], i) => (
                <div key={i}>
                  <i>{ICONS[i]}</i>
                  <div>
                    <b>{b}</b>
                    <p className="muted">{p}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <FeedbackForm />
        </div>
      </section>
    </>
  )
}
