import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { useL } from '../i18n'
import { DOCS } from '../data/content'
import Bidi from './Bidi'

const EASE = [0.2, 0.8, 0.2, 1]

const DocIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
    <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" />
    <path d="M14 3v5h5M9 13h6M9 17h4" />
  </svg>
)
const Download = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
    <path d="M12 4v11M7 10l5 5 5-5M5 20h14" />
  </svg>
)
const Chevron = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true">
    <path d="M6 9l6 6 6-6" />
  </svg>
)

/** Maktab hujjatlarini yuklab olish (o'quv reja, litsenziya) — sarlavhadagi tugma. */
export default function DocsMenu() {
  const { t } = useL()
  const [open, setOpen] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    const out = (e) => !ref.current?.contains(e.target) && setOpen(false)
    const esc = (e) => e.key === 'Escape' && setOpen(false)
    addEventListener('pointerdown', out)
    addEventListener('keydown', esc)
    return () => {
      removeEventListener('pointerdown', out)
      removeEventListener('keydown', esc)
    }
  }, [])

  return (
    <div className="docs" ref={ref}>
      <button
        type="button"
        className={`btn b-gold docs-trigger${open ? ' open' : ''}`}
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        <DocIcon />
        {t('nav.docs')}
        <i className="chev">
          <Chevron />
        </i>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            className="lang-panel docs-panel"
            role="menu"
            aria-label={t('nav.docs')}
            initial={{ opacity: 0, y: -10, scale: 0.94, filter: 'blur(6px)' }}
            animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
            exit={{ opacity: 0, y: -6, scale: 0.97, filter: 'blur(4px)' }}
            transition={{ duration: 0.32, ease: EASE }}
          >
            <ul>
              {DOCS.map((d) => (
                <li key={d.key}>
                  <a role="menuitem" href={d.file} download onClick={() => setOpen(false)}>
                    <span className="mono">PDF</span>
                    <span className="names">
                      <b>
                        <Bidi text={t(`nav.${d.key}`)} />
                      </b>
                      <small>
                        {t('nav.docDownload')} · <bdi dir="ltr">{d.size}</bdi>
                      </small>
                    </span>
                    <span className="tick">
                      <Download />
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

/** Mobil menyu uchun oddiy havolalar. */
export function DocsLinks() {
  const { t } = useL()
  return (
    <div className="docs-links">
      {DOCS.map((d) => (
        <a key={d.key} href={d.file} download>
          <Download />
          <Bidi text={t(`nav.${d.key}`)} />
          <small>
            <bdi dir="ltr">PDF · {d.size}</bdi>
          </small>
        </a>
      ))}
    </div>
  )
}
