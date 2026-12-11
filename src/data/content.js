/* Tilga bog'liq bo'lmagan ma'lumotlar: yo'llar, rasm joylari, raqamlar.
   Barcha matnlar src/i18n/locales/*.js fayllarida. */
export const REASON_ICONS = ['people', 'chart', 'teacher', 'globe', 'arabic', 'cap', 'screen', 'heart']

export const PROGRAM_SLOTS = [
  ['prog-math', 'Matematika darsi'],
  ['prog-eng', 'Ingliz tili darsi'],
  ['prog-sci', 'Laboratoriya / tabiiy fanlar'],
  ['prog-ielts', 'IELTS mashg‘uloti'],
  ['prog-robo', 'Robototexnika / IT'],
  ['prog-arts', 'Sport yoki san’at'],
]

/* Ustozlar sahifasida bir sahifadagi kartalar soni */
export const TEACHERS_PER_PAGE = 8

export const STATS = [{ to: 7.0, dec: 1 }, { to: 47 }, { to: 16 }]

/* pos — rasmning qaysi qismi tik kartada ko'rinsin (object-position) */
export const DAY = [
  { time: '07:30', slot: 'd1', hint: 'Ertalab: o‘quvchilar maktabga kelmoqda', pos: '30% 50%' },
  { time: '08:00', slot: 'd2', hint: 'Dars: elektron doska oldida', pos: '34% 50%' },
  { time: '12:00', slot: 'd3', hint: 'Tushlik: oshxona', pos: '45% 50%' },
  { time: '13:00', slot: 'd4', hint: 'Ingliz tili / speaking club', pos: '62% 50%' },
  { time: '15:00', slot: 'd5', hint: 'Tamaddi va to‘garaklar', pos: '22% 50%' },
  { time: '16:30', slot: 'd6', hint: 'Ota-onalar farzandlarini olib ketmoqda', pos: '82% 50%' },
]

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
