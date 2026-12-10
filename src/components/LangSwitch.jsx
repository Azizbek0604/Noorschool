import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { LANGS, useL } from '../i18n'

const EASE = [0.2, 0.8, 0.2, 1]
const Globe = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
    <circle cx="12" cy="12" r="9" />
    <path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" />
  </svg>
)
const Chevron = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
    <path d="M6 9l6 6 6-6" />
  </svg>
)
const Check = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6">
    <path d="M5 12.5l4.5 4.5L19 7.5" />
  </svg>
)

export default function LangSwitch() {
  const { t, lang, setLang } = useL()
  const [open, setOpen] = useState(false)
  const [hover, setHover] = useState(null)
  const ref = useRef(null)
  useEffect(() => {
    const out = (e) => {
      if (!ref.current?.contains(e.target)) setOpen(false)
    }
    const esc = (e) => e.key === 'Escape' && setOpen(false)
    addEventListener('pointerdown', out)
    addEventListener('keydown', esc)
    return () => {
      removeEventListener('pointerdown', out)
      removeEventListener('keydown', esc)
    }
  }, [])
  const cur = LANGS.find((l) => l.code === lang) || LANGS[0]
  const active = hover ?? lang

  return (
    <div className="lang" ref={ref}>
      <button
        type="button"
        className={`lang-trigger${open ? ' open' : ''}`}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={t('nav.lang')}
        onClick={() => setOpen(!open)}
      >
        <Globe />
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={cur.code}
            initial={{ y: 10, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -10, opacity: 0 }}
            transition={{ duration: 0.25, ease: EASE }}
          >
            {cur.short}
          </motion.span>
        </AnimatePresence>
        <i className="chev">
          <Chevron />
        </i>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            className="lang-panel"
            role="listbox"
            aria-label={t('nav.lang')}
            initial={{ opacity: 0, y: -10, scale: 0.94, filter: 'blur(6px)' }}
            animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
            exit={{ opacity: 0, y: -6, scale: 0.97, filter: 'blur(4px)' }}
            transition={{ duration: 0.32, ease: EASE }}
            onMouseLeave={() => setHover(null)}
          >
            <motion.ul
              initial="h"
              animate="s"
              variants={{ s: { transition: { staggerChildren: 0.035, delayChildren: 0.06 } } }}
            >
              {LANGS.map((l) => {
                const on = l.code === lang
                return (
                  <motion.li
                    key={l.code}
                    variants={{
                      h: { opacity: 0, y: 8 },
                      s: { opacity: 1, y: 0, transition: { duration: 0.3, ease: EASE } },
                    }}
                  >
                    <button
                      type="button"
                      role="option"
                      aria-selected={on}
                      className={on ? 'on' : ''}
                      onMouseEnter={() => setHover(l.code)}
                      onFocus={() => setHover(l.code)}
                      onClick={() => {
                        setOpen(false)
                        if (!on) setLang(l.code)
                      }}
                    >
                      {active === l.code && (
                        <motion.span
                          layoutId="langHover"
                          className="lang-hl"
                          transition={{ type: 'spring', stiffness: 500, damping: 38 }}
                        />
                      )}
                      <span className="mono">{l.short}</span>
                      <span className="names">
                        <b lang={l.code}>{l.name}</b>
                        <small>{l.en}</small>
                      </span>
                      <span className="tick">
                        {on && (
                          <motion.span
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ type: 'spring', stiffness: 500, damping: 25 }}
                          >
                            <Check />
                          </motion.span>
                        )}
                      </span>
                    </button>
                  </motion.li>
                )
              })}
            </motion.ul>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export function LangPills() {
  const { lang, setLang } = useL()
  return (
    <div className="mlang">
      {LANGS.map((l) => (
        <button
          key={l.code}
          type="button"
          lang={l.code}
          aria-current={l.code === lang}
          onClick={() => setLang(l.code)}
        >
          {l.code === lang && (
            <motion.span
              layoutId="mlangPill"
              className="mlang-pill"
              transition={{ type: 'spring', stiffness: 450, damping: 34 }}
            />
          )}
          <span className="mono">{l.short}</span>
          {l.name}
        </button>
      ))}
    </div>
  )
}
