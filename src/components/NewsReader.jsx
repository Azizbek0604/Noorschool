import { useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Media from './Media'
import { lockScroll } from '../lib/lenis'
import { useL } from '../i18n'

/**
 * Yangilikni to'liq o'qish oynasi.
 *
 *   <NewsReader item={open != null ? { ...news[open], i: open, tag } : null} onClose={() => setOpen(null)} />
 *
 * item — { i, tag, date, title, text } yoki null (yopiq)
 */
export default function NewsReader({ item, onClose }) {
  const { t } = useL()
  const open = item != null

  useEffect(() => {
    lockScroll(open)
    if (!open) return undefined
    const onKey = (e) => e.key === 'Escape' && onClose()
    addEventListener('keydown', onKey)
    return () => {
      removeEventListener('keydown', onKey)
      lockScroll(false)
    }
  }, [open, onClose])

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="nr"
          role="dialog"
          aria-modal="true"
          aria-label={item.title}
          onClick={onClose}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.article
            className="nr-card"
            data-lenis-prevent
            onClick={(e) => e.stopPropagation()}
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 20, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.2, 0.8, 0.2, 1] }}
          >
            <button className="nr-x" type="button" aria-label={t('common.close')} onClick={onClose}>
              ×
            </button>
            <div className="bc-img">
              <Media slot={`n${item.i}`} nolabel />
              {item.tag && <span className="bc-tag">{item.tag}</span>}
            </div>
            <div className="nr-body">
              <time className="bc-date">{item.date}</time>
              <h2>{item.title}</h2>
              <p>{item.text}</p>
            </div>
          </motion.article>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
