import { Component } from 'react'

const RELOAD_KEY = 'noor-chunk-reload'

/* sessionStorage ba'zi brauzer rejimlarida (maxfiy oyna) xato berishi mumkin — xavfsiz o'rab olamiz */
const store = {
  get: (k) => {
    try {
      return sessionStorage.getItem(k)
    } catch {
      return null
    }
  },
  set: (k, v) => {
    try {
      sessionStorage.setItem(k, v)
    } catch {
      /* e'tiborsiz */
    }
  },
  del: (k) => {
    try {
      sessionStorage.removeItem(k)
    } catch {
      /* e'tiborsiz */
    }
  },
}
// sahifa muvaffaqiyatli ochilgach, qayta yuklash belgisini tozalaymiz (keyingi yangilanishlar uchun)
setTimeout(() => store.del(RELOAD_KEY), 10000)

/**
 * Sahifa ichida kutilmagan xato bo'lsa, butun sayt oq ekranga aylanmaydi:
 * xato faqat shu bo'lakda ushlanadi va foydalanuvchiga tushunarli xabar chiqadi.
 * Yangi versiya joylangandan keyin eski fayl topilmasa (chunk xatosi) — sahifa bir marta o'zi yangilanadi.
 */
export default class ErrorBoundary extends Component {
  state = { error: null }

  static getDerivedStateFromError(error) {
    return { error }
  }

  componentDidCatch(error) {
    const chunk =
      /Loading chunk|dynamically imported module|Failed to fetch|Importing a module script failed/i.test(
        String(error?.message),
      )
    if (chunk && !store.get(RELOAD_KEY)) {
      store.set(RELOAD_KEY, '1')
      location.reload()
      return
    }
    console.error('[Noor School]', error)
  }

  componentDidUpdate(prev) {
    // boshqa sahifaga o'tilganda xato holatini tozalaymiz
    if (prev.resetKey !== this.props.resetKey && this.state.error) this.setState({ error: null })
  }

  render() {
    if (!this.state.error) return this.props.children
    const {
      title = 'Nimadir xato ketdi',
      text = 'Sahifani yangilab ko‘ring.',
      button = 'Yangilash',
    } = this.props.labels || {}
    return (
      <section className="err-box" role="alert">
        <div className="w">
          <h1 className="h-m">{title}</h1>
          <p className="lead">{text}</p>
          <button
            type="button"
            className="btn b-gold"
            onClick={() => {
              store.del(RELOAD_KEY)
              location.reload()
            }}
          >
            {button}
          </button>
        </div>
      </section>
    )
  }
}
