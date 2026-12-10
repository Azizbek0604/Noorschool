import { StrictMode, Suspense } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import '@fontsource-variable/bricolage-grotesque'
import '@fontsource-variable/onest'
import '@fontsource-variable/noto-kufi-arabic'
import './i18n'
import './styles/global.css'
import App from './App'
import { AppProvider } from './lib/store'

/* sichqoncha bilan bosilganda fokus halqasi ko'rinmasin, klaviatura (Tab) bilan esa ko'rinsin */
addEventListener('pointerdown', () => document.documentElement.classList.add('mouse'), true)
addEventListener(
  'keydown',
  (e) => {
    if (e.key === 'Tab') document.documentElement.classList.remove('mouse')
  },
  true,
)

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Suspense fallback={<div style={{ minHeight: '100vh', background: '#0D2B1D' }} />}>
        <AppProvider>
          <App />
        </AppProvider>
      </Suspense>
    </BrowserRouter>
  </StrictMode>,
)
