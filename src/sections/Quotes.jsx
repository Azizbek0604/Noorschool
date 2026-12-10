import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { useL } from '../i18n'
import Media from '../components/Media'

const DUR = 7

export default function Quotes() {
  const { t, L } = useL()
  const QUOTES = L.quotes.items
  const [i, setI] = useState(0)
  const [paused, setPaused] = useState(false)
  const count = QUOTES.length
  const go = (n) => setI((n + count) % count)
  useEffect(() => {
    if (paused || count < 2) return
    const t = setTimeout(() => setI((x) => (x + 1) % count), DUR * 1000)
    return () => clearTimeout(t)
  }, [i, paused, count])
  const [q, n, r] = QUOTES[i % count] || QUOTES[0]
  return (
    <section onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div className="w qs">
        <Media slot="quote" hint="Ota-ona yoki o‘quvchi surati" />
        <div className="qv">
          <div className="kicker">{t('quotes.kicker')}</div>
          <AnimatePresence mode="wait">
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 24, filter: 'blur(6px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: -16, filter: 'blur(6px)' }}
              transition={{ duration: 0.55, ease: [0.2, 0.8, 0.2, 1] }}
            >
              <blockquote>“{q}”</blockquote>
              <footer style={{ marginTop: 28 }}>
                <div>
                  <b>{n}</b>
                  <span className="muted">{r}</span>
                </div>
              </footer>
            </motion.div>
          </AnimatePresence>
          <footer>
            <div className="qdots">
              {QUOTES.map((_, k) => (
                <i key={k}>
                  {k === i && (
                    <motion.b
                      key={`${i}-${paused}`}
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: paused ? 1 : 1 }}
                      transition={{ duration: paused ? 0 : DUR, ease: 'linear' }}
                    />
                  )}
                  {k < i && <b />}
                </i>
              ))}
            </div>
            <div className="qnav">
              <button type="button" aria-label={t('common.prev')} onClick={() => go(i - 1)}>
                ←
              </button>
              <button type="button" aria-label={t('common.next')} onClick={() => go(i + 1)}>
                →
              </button>
            </div>
          </footer>
        </div>
      </div>
    </section>
  )
}
