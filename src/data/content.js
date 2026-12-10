/* Tilga bog'liq bo'lmagan ma'lumotlar: yo'llar, rasm joylari, raqamlar.
   Barcha matnlar src/i18n/locales/*.js fayllarida. */
export const NAV = [
  ['/haqida', 'about'],
  ['/talim', 'edu'],
  ['/ustozlar', 'teachers'],
  ['/hayot', 'life'],
  ['/natijalar', 'results'],
  ['/galereya', 'gallery'],
  ['/yangiliklar', 'news'],
  ['/aloqa', 'contact'],
]
export const PAGE_KEY = {
  '/': null,
  '/haqida': 'about',
  '/talim': 'edu',
  '/ustozlar': 'teachers',
  '/hayot': 'life',
  '/natijalar': 'results',
  '/qabul': 'admission',
  '/galereya': 'gallery',
  '/yangiliklar': 'news',
  '/aloqa': 'contact',
}

export const REASON_ICONS = ['people', 'chart', 'teacher', 'globe', 'arabic', 'cap', 'screen', 'heart']

export const PROGRAM_SLOTS = [
  ['prog-math', 'Matematika darsi'],
  ['prog-eng', 'Ingliz tili darsi'],
  ['prog-sci', 'Laboratoriya / tabiiy fanlar'],
  ['prog-ielts', 'IELTS mashg‘uloti'],
  ['prog-robo', 'Robototexnika / IT'],
  ['prog-arts', 'Sport yoki san’at'],
]

export const STATS = [{ to: 94, suffix: '%' }, { to: 7.0, dec: 1 }, { to: 47 }, { to: 16 }]

/* pos — rasmning qaysi qismi tik kartada ko'rinsin (object-position) */
export const DAY = [
  { time: '07:30', slot: 'd1', hint: 'Ertalab: o‘quvchilar maktabga kelmoqda', pos: '30% 50%' },
  { time: '08:00', slot: 'd2', hint: 'Dars: elektron doska oldida', pos: '34% 50%' },
  { time: '12:00', slot: 'd3', hint: 'Tushlik: oshxona', pos: '45% 50%' },
  { time: '13:00', slot: 'd4', hint: 'Ingliz tili / speaking club', pos: '62% 50%' },
  { time: '15:00', slot: 'd5', hint: 'Tamaddi va to‘garaklar', pos: '22% 50%' },
  { time: '16:30', slot: 'd6', hint: 'Ota-onalar farzandlarini olib ketmoqda', pos: '82% 50%' },
]

/* ustoz -> fan filtri kaliti (tartib locales/*.teach bilan bir xil) */
export const TEACH_F = ['mat', 'eng', 'sci', 'sci', 'eng', 'it', 'pri', 'uz']
export const FILT = ['all', 'mat', 'eng', 'sci', 'it', 'pri', 'uz']

export const GALLERY_AR = [
  '9/16',
  '3/4',
  '3/4',
  '9/16',
  '3/4',
  '3/4',
  '9/16',
  '3/4',
  '3/4',
  '9/16',
  '3/4',
  '9/16',
] // video 9/16, rasm 3/4

/* Yuklab olinadigan hujjatlar — fayllar public/docs/ papkasida */
export const DOCS = [
  { key: 'docPlan', file: '/docs/noor-school-oquv-reja-2026-2027.pdf', size: '962 KB' },
  { key: 'docLicense', file: '/docs/noor-school-litsenziya.pdf', size: '811 KB' },
]

/* Maktab hayoti: "Maktabimizdan lavhalar" — haqiqiy rasmlar (src/images/g12…g17)
   area — CSS grid joyi (global.css → .moments) */
export const MOMENTS = [
  { slot: 'g18', area: 'a' },
  { slot: 'g12', area: 'b' },
  { slot: 'life-eng', area: 'c', pos: '50% 50%' },
  { slot: 'g14', area: 'd' },
  { slot: 'g13', area: 'e' },
  { slot: 'g15', area: 'f' },
]
