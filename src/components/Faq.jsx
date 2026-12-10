import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

export default function Faq({ items }) {
  const [open, setOpen] = useState(0)
  return (
    <div>
      {items.map(([q, a], i) => (
        <div className="qa" key={q}>
          <button type="button" aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)}>
            {q}
          </button>
          <AnimatePresence initial={false}>
            {open === i && (
              <motion.div
                className="ans"
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.45, ease: [0.2, 0.8, 0.2, 1] }}
              >
                <p>{a}</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}
    </div>
  )
}
