import { useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Media from './Media'
import { lockScroll } from '../lib/lenis'
import { useL } from '../i18n'

/**
 * Qayta ishlatiladigan katta ko'rish oynasi (rasm yoki video).
 *
 *   <Lightbox slot={open != null ? `g${open}` : null} hint="..." onClose={() => setOpen(null)}
 *             onStep={(d) => setOpen((open + d + n) % n)} />
 *
 * slot   — ko'rsatiladigan Media joyi; null bo'lsa oyna yopiq
 * onStep — (ixtiyoriy) ←/→ tugmalari bosilganda -1 yoki +1 bilan chaqiriladi
 */
export default function Lightbox({ slot, hint, onClose, onStep }) {
  const { t, rtl } = useL()
  const open = slot != null

  useEffect(() => {
    lockScroll(open)
    if (!open) return undefined
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (!onStep) return
      if (e.key === 'ArrowRight') onStep(rtl ? -1 : 1)
      if (e.key === 'ArrowLeft') onStep(rtl ? 1 : -1)
    }
    addEventListener('keydown', onKey)
    return () => removeEventListener('keydown', onKey)
  }, [open, onClose, onStep, rtl])

  // sahifadan chiqib ketilganda aylantirish qulfini albatta yechamiz
  useEffect(() => () => lockScroll(false), [])

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="lb"
          role="dialog"
          aria-modal="true"
          aria-label={hint}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={(e) => e.target === e.currentTarget && onClose()}
        >
          <motion.div
            key={slot}
            className="lb-box"
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4 }}
          >
            <Media className="lb-media" slot={slot} hint={hint} controls />
          </motion.div>
          <button className="x" type="button" aria-label={t('common.close')} onClick={onClose}>
            ×
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
