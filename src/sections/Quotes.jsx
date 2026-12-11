import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { useL } from '../i18n'

/** Bitta fikr ekranda turadigan vaqt (soniya). Keyingisiga progress chizig'i tugaganda o'tadi. */
const DUR = 8

const Stars = () => (
  <span className="qx-stars" aria-hidden="true">
    {Array.from({ length: 5 }, (_, k) => (
      <svg key={k} viewBox="0 0 24 24" width="18" height="18">
        <path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9z" />
      </svg>
    ))}
  </span>
)

/* Ism bosh harfi — surat o'rniga */
const initial = (name) => (name || '?').trim().charAt(0).toUpperCase()

/** Ota-onalar fikri — suratsiz, to'q yashil panelda. O'ngdagi ro'yxatdan istalgan fikrni tanlash mumkin. */
export default function Quotes() {
  const { t, L } = useL()
  const items = L.quotes.items
  const count = items.length
  const [i, setI] = useState(0)
  const [paused, setPaused] = useState(false)
  const go = (n) => setI((n + count) % count)
  const [q, name, role] = items[i] || items[0]

  return (
    <section>
      <div className="w">
        <div
          className={`qx${paused ? ' is-paused' : ''}`}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
        >
          <span className="qx-mark" aria-hidden="true">
            “
          </span>

          <div className="qx-main">
            <div className="qx-top">
              <div className="kicker">{t('quotes.kicker')}</div>
              <Stars />
            </div>
            <AnimatePresence mode="wait">
              <motion.figure
                key={i}
                className="qx-quote"
                initial={{ opacity: 0, y: 22, filter: 'blur(6px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                exit={{ opacity: 0, y: -14, filter: 'blur(6px)' }}
                transition={{ duration: 0.5, ease: [0.2, 0.8, 0.2, 1] }}
              >
                <blockquote>{q}</blockquote>
                <figcaption>
                  <span className="qx-ava">{initial(name)}</span>
                  <span>
                    <b>{name}</b>
                    <small>{role}</small>
                  </span>
                </figcaption>
              </motion.figure>
            </AnimatePresence>
            <div className="qnav qx-nav">
              <button type="button" aria-label={t('common.prev')} onClick={() => go(i - 1)}>
                ←
              </button>
              <button type="button" aria-label={t('common.next')} onClick={() => go(i + 1)}>
                →
              </button>
            </div>
          </div>

          <ul className="qx-list">
            {items.map(([, n, r], k) => (
              <li key={k}>
                <button
                  type="button"
                  className={k === i ? 'on' : ''}
                  aria-pressed={k === i}
                  onClick={() => setI(k)}
                >
                  <span className="qx-ava">{initial(n)}</span>
                  <span>
                    <b>{n}</b>
                    <small>{r}</small>
                  </span>
                  <i className="qx-track">
                    {k === i && (
                      <i
                        key={i}
                        className="qx-bar"
                        style={{ animationDuration: `${DUR}s` }}
                        onAnimationEnd={() => count > 1 && go(i + 1)}
                      />
                    )}
                  </i>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
