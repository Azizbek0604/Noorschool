import { Suspense, useEffect, useLayoutEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import Header from './components/Header'
import Footer from './components/Footer'
import Logo from './components/Logo'
import { EditBar, Toast, TelegramBtn } from './components/Chrome'
import ErrorBoundary from './components/ErrorBoundary'
import { ROUTES, NotFound, findRoute } from './routes'
import { useL } from './i18n'
import { startLenis, getLenis, scrollTo } from './lib/lenis'
import { ScrollTrigger, RM } from './lib/gsap'

const EASE = [0.76, 0, 0.24, 1]

/** Sahifa almashganda yashil parda yopilib-ochiladi. */
function Page({ children }) {
  const { pathname, hash } = useLocation()
  const { t, lang } = useL()
  const route = findRoute(pathname)
  const notFound = !route
  useLayoutEffect(() => {
    getLenis()?.scrollTo(0, { immediate: true })
    window.scrollTo(0, 0)
  }, [pathname])
  useEffect(() => {
    const key = route?.key
    document.title = notFound
      ? `${t('notFound.title')} — ${t('meta.site')}`
      : key
        ? `${t(`nav.${key}`)} — ${t('meta.site')}`
        : t('meta.title')
  }, [route, lang, notFound, t])
  useEffect(() => {
    const t = setTimeout(
      () => {
        ScrollTrigger.refresh()
        if (hash) scrollTo(hash)
      },
      RM ? 50 : 750,
    )
    return () => clearTimeout(t)
  }, [pathname, hash])
  if (RM) return children
  return (
    <>
      {children}
      <motion.div
        className="curtain"
        initial={{ y: '0%' }}
        animate={{ y: '-100%', transition: { duration: 0.8, ease: EASE, delay: 0.1 } }}
        exit={{ y: '0%' }}
        style={{ originY: 0 }}
      >
        <motion.div initial={{ opacity: 1 }} animate={{ opacity: 0, transition: { duration: 0.3 } }}>
          <Logo word="#F5F1E8" height={64} />
        </motion.div>
      </motion.div>
      <motion.div
        className="curtain"
        initial={{ y: '100%' }}
        animate={{ y: '100%' }}
        exit={{ y: '0%', transition: { duration: 0.6, ease: EASE } }}
      />
    </>
  )
}

export default function App() {
  const location = useLocation()
  const { t, lang } = useL()
  useEffect(() => {
    startLenis()
  }, [])
  return (
    <>
      <a className="skip" href="#main">
        {t('a11y.skip')}
      </a>
      <Header />
      <AnimatePresence mode="wait">
        <motion.main
          id="main"
          tabIndex={-1}
          key={`${location.pathname}-${lang}`}
          initial={{ opacity: 1 }}
          exit={{ opacity: 1, transition: { duration: 0.6 } }}
        >
          <Page>
            <ErrorBoundary
              resetKey={location.pathname}
              labels={{ title: t('error.title'), text: t('error.text'), button: t('error.btn') }}
            >
              <Suspense fallback={<div style={{ minHeight: '100vh', background: 'var(--forest)' }} />}>
                <Routes location={location}>
                  {ROUTES.map(({ path, element: Page }) => (
                    <Route key={path} path={path} element={<Page />} />
                  ))}
                  <Route path="*" element={<NotFound />} />
                </Routes>
              </Suspense>
            </ErrorBoundary>
            <Footer />
          </Page>
        </motion.main>
      </AnimatePresence>
      <EditBar />
      <TelegramBtn />
      <Toast />
    </>
  )
}
