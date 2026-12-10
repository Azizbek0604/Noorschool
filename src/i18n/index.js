import i18n from 'i18next'
import { initReactI18next, useTranslation } from 'react-i18next'
import LanguageDetector from 'i18next-browser-languagedetector'
import resourcesToBackend from 'i18next-resources-to-backend'
import uz from './locales/uz'

export const LANGS = [
  { code: 'uz', name: 'O‘zbekcha', en: 'Uzbek', short: 'UZ' },
  { code: 'en', name: 'English', en: 'English', short: 'EN' },
  { code: 'ru', name: 'Русский', en: 'Russian', short: 'RU' },
  { code: 'ar', name: 'العربية', en: 'Arabic', short: 'AR' },
]
const RTL = ['ar']

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  /* o'zbekcha doim tayyor; qolgan tillar faqat tanlanganda yuklanadi */
  .use(resourcesToBackend((lng) => import(`./locales/${lng}.js`).then((m) => m.default)))
  .init({
    resources: { uz: { translation: uz } },
    partialBundledLanguages: true,
    fallbackLng: 'uz',
    supportedLngs: LANGS.map((l) => l.code),
    nonExplicitSupportedLngs: true,
    interpolation: { escapeValue: false },
    returnObjects: true,
    detection: {
      order: ['querystring', 'localStorage', 'navigator'],
      lookupQuerystring: 'lang',
      lookupLocalStorage: 'noor-lang',
      caches: ['localStorage'],
    },
  })

const applyDir = (lng) => {
  const l = (lng || 'uz').slice(0, 2)
  const el = document.documentElement
  el.lang = l
  el.dir = RTL.includes(l) ? 'rtl' : 'ltr'
  const L = i18n.getResourceBundle(l, 'translation')
  if (L) document.querySelector('meta[name="description"]')?.setAttribute('content', L.meta.desc)
}
applyDir(i18n.resolvedLanguage)
i18n.on('languageChanged', applyDir)

/** t — matn kaliti bo'yicha; L — joriy tilning to'liq obyekti (ro'yxatlar uchun qulay). */
export function useL() {
  const { t, i18n: inst } = useTranslation()
  const lang = (inst.resolvedLanguage || 'uz').slice(0, 2)
  const L = inst.getResourceBundle(lang, 'translation') || uz
  return { t, L, lang, rtl: RTL.includes(lang), setLang: (c) => inst.changeLanguage(c) }
}

export default i18n
