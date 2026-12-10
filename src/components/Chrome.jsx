import { AnimatePresence, motion } from 'framer-motion'
import { useApp } from '../lib/store'
import { useL } from '../i18n'
import { SCHOOL } from '../config'

export function EditBar() {
  const { edit, setEdit, clearAll, admin } = useApp()
  const { t } = useL()
  if (!admin) return null
  return (
    <div className="editbar">
      <button type="button" className={edit ? 'on' : ''} aria-pressed={edit} onClick={() => setEdit(!edit)}>
        {edit ? t('common.editDone') : t('common.editOn')}
      </button>
      {edit && <span className="hint">{t('common.editHint')}</span>}
      <button type="button" onClick={clearAll}>
        {t('common.clear')}
      </button>
    </div>
  )
}

export function Toast() {
  const { toastMsg } = useApp()
  return (
    <AnimatePresence>
      {toastMsg && (
        <motion.div
          key={toastMsg.k}
          className="toast"
          role="status"
          initial={{ opacity: 0, y: 20, x: '-50%' }}
          animate={{ opacity: 1, y: 0, x: '-50%' }}
          exit={{ opacity: 0, y: 10, x: '-50%' }}
        >
          {toastMsg.m}
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export function TelegramBtn() {
  const { toast } = useApp()
  const { t } = useL()
  const icon = (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="#fff">
      <path d="M21.5 3.5L2.8 10.7c-1.3.5-1.3 1.2-.2 1.5l4.8 1.5 1.8 5.6c.2.6.4.8.9.8.4 0 .6-.2.9-.4l2.3-2.2 4.7 3.5c.9.5 1.5.2 1.7-.8l3.1-14.6c.3-1.3-.5-1.9-1.3-1.6z" />
    </svg>
  )
  if (SCHOOL.telegram)
    return (
      <a
        className="tg"
        href={`https://t.me/${SCHOOL.telegram}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t('common.tg')}
      >
        {icon}
      </a>
    )
  return (
    <button
      className="tg"
      type="button"
      aria-label={t('common.tg')}
      onClick={() => toast(t('common.tgToast'))}
    >
      {icon}
    </button>
  )
}
