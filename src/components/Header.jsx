import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import Logo from './Logo'
import DocsMenu, { DocsLinks } from './DocsMenu'
import LangSwitch, { LangPills } from './LangSwitch'
import { NAV } from '../data/content'
import { lockScroll } from '../lib/lenis'
import { useL } from '../i18n'
import Bidi from './Bidi'

export default function Header() {
  const { t } = useL()
  const { pathname } = useLocation()
  const [y, setY] = useState(0)
  const [dir, setDir] = useState(0)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    let last = scrollY
    const on = () => {
      const n = scrollY
      setDir(n > last && n > 300 ? 1 : -1)
      last = n
      setY(n)
    }
    on()
    addEventListener('scroll', on, { passive: true })
    return () => removeEventListener('scroll', on)
  }, [])
  useEffect(() => {
    setOpen(false)
  }, [pathname])
  useEffect(() => {
    lockScroll(open)
    document.body.classList.toggle('nav-open', open)
  }, [open])

  const vh = typeof innerHeight === 'number' ? innerHeight : 800
  let solid
  const ink = false
  solid = y > vh * 0.55
  const hide = dir === 1 && solid && !open
  const cls = ['hdr', solid && !open && 'solid', ink && !solid && !open && 'ink', hide && 'hide']
    .filter(Boolean)
    .join(' ')

  return (
    <>
      <header
        className={cls}
        style={open ? { background: 'var(--forest)', color: 'var(--ivory)' } : undefined}
      >
        <div className="w">
          <Link className="logo" to="/" aria-label={t('nav.homeAria')}>
            <Logo word="var(--logo-word)" />
          </Link>
          <nav className="menu" aria-label={t('nav.mainMenu')}>
            {NAV.map(([to, key]) => (
              <NavLink key={to} to={to} className={({ isActive }) => (isActive ? 'active' : '')}>
                {({ isActive }) => (
                  <>
                    {isActive && (
                      <motion.span
                        layoutId="navpill"
                        className="pill"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      />
                    )}
                    {t(`nav.${key}`)}
                  </>
                )}
              </NavLink>
            ))}
          </nav>
          <LangSwitch />
          <DocsMenu />
          <button
            className={`burger${open ? ' open' : ''}`}
            type="button"
            aria-label={t('nav.menu')}
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            <i />
            <i />
            <i />
          </button>
        </div>
      </header>
      <AnimatePresence>
        {open && (
          <motion.nav
            className="mnav"
            aria-label={t('nav.mobileMenu')}
            initial={{ clipPath: 'circle(0% at 50% 0%)' }}
            animate={{ clipPath: 'circle(150% at 50% 0%)' }}
            exit={{ clipPath: 'circle(0% at 50% 0%)' }}
            transition={{ duration: 0.7, ease: [0.7, 0, 0.2, 1] }}
          >
            {[['/', 'home'], ...NAV, ['/qabul', 'admissionYear']].map(([to, key], i) => (
              <motion.div
                key={to}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 + i * 0.04, duration: 0.5 }}
              >
                <NavLink to={to} end className={({ isActive }) => (isActive ? 'active' : '')}>
                  <Bidi text={t(`nav.${key}`)} />
                </NavLink>
              </motion.div>
            ))}
            <DocsLinks />
            <LangPills />
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  )
}
