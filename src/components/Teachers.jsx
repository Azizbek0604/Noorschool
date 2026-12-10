import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Media from './Media'
import { lockScroll } from '../lib/lenis'
import { useL } from '../i18n'

/** ids — ko'rsatiladigan ustozlar tartib raqamlari */
export function TeacherGrid({ ids, onOpen }) {
  const { L } = useL()
  return (
    <motion.div className="tchs" layout>
      <AnimatePresence mode="popLayout">
        {ids.map((i) => {
          const t = L.teach[i]
          return (
            <motion.button
              layout
              key={i}
              className="tch"
              type="button"
              onClick={() => onOpen(i)}
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.45, ease: [0.2, 0.8, 0.2, 1] }}
            >
              <Media slot={`t${i}`} hint={t.n} nolabel />
              <b>{t.n}</b>
              <span>{t.s}</span>
            </motion.button>
          )
        })}
      </AnimatePresence>
    </motion.div>
  )
}

export function TeacherModal({ index, onClose }) {
  const { t: tr, L } = useL()
  const t = index == null ? null : L.teach[index]
  useEffect(() => {
    lockScroll(!!t)
    const k = (e) => e.key === 'Escape' && onClose()
    addEventListener('keydown', k)
    return () => {
      removeEventListener('keydown', k)
      lockScroll(false)
    }
  }, [t, onClose])
  return (
    <AnimatePresence>
      {t && (
        <motion.div
          className="modal"
          role="dialog"
          aria-modal="true"
          aria-labelledby="mName"
          onClick={(e) => e.target === e.currentTarget && onClose()}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="card"
            initial={{ y: 60, scale: 0.96, opacity: 0 }}
            animate={{ y: 0, scale: 1, opacity: 1 }}
            exit={{ y: 40, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 260, damping: 28 }}
          >
            <Media slot={`t${index}`} hint={t.n} />
            <div className="bd">
              <button className="x" type="button" aria-label={tr('common.close')} onClick={onClose} autoFocus>
                ×
              </button>
              <span className="chip" style={{ alignSelf: 'start' }}>
                {t.s}
              </span>
              <h3 className="h-m" id="mName">
                {t.n}
              </h3>
              <p className="lead" style={{ fontSize: 17 }}>
                {t.b}
              </p>
              <div className="chips">
                {t.c.map((c) => (
                  <span className="chip" key={c}>
                    {c}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export function useTeacherModal() {
  const [idx, setIdx] = useState(null)
  return { idx, open: setIdx, close: () => setIdx(null) }
}
