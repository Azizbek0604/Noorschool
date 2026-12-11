import { lazy } from 'react'
import { matchPath } from 'react-router-dom'
import Home from './pages/Home'

/* Ichki sahifalar kerak bo'lganda yuklanadi — birinchi ochilish tezroq */
const page = (load) => lazy(load)

/**
 * Saytning barcha sahifalari — yagona ro'yxat (React Router).
 *
 * path    — manzil
 * key     — nav.<key> matni: sahifa sarlavhasi (document.title) va menyu uchun
 * nav     — true bo'lsa yuqori menyuda ko'rinadi (tartib shu ro'yxatdagidek)
 * element — sahifa komponenti
 */
export const ROUTES = [
  { path: '/', key: null, element: Home },
  { path: '/haqida', key: 'about', nav: true, element: page(() => import('./pages/About')) },
  { path: '/talim', key: 'edu', nav: true, element: page(() => import('./pages/Education')) },
  { path: '/ustozlar', key: 'teachers', nav: true, element: page(() => import('./pages/Teachers')) },
  { path: '/ustozlar/:id', key: 'teachers', element: page(() => import('./pages/TeacherProfile')) },
  { path: '/hayot', key: 'life', nav: true, element: page(() => import('./pages/Life')) },
  { path: '/natijalar', key: 'results', nav: true, element: page(() => import('./pages/Results')) },
  { path: '/qabul', key: 'admission', element: page(() => import('./pages/Admissions')) },
  { path: '/galereya', key: 'gallery', nav: true, element: page(() => import('./pages/Gallery')) },
  { path: '/yangiliklar', key: 'news', nav: true, element: page(() => import('./pages/News')) },
  { path: '/aloqa', key: 'contact', nav: true, element: page(() => import('./pages/Contact')) },
]

export const NotFound = page(() => import('./pages/NotFound'))

/** Yuqori menyu: [manzil, kalit] */
export const NAV = ROUTES.filter((r) => r.nav).map((r) => [r.path, r.key])

/** Manzilga mos sahifa (topilmasa — undefined, ya'ni 404) */
export const findRoute = (pathname) => ROUTES.find((r) => matchPath({ path: r.path, end: true }, pathname))
