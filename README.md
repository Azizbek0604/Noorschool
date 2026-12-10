# Noor School — rasmiy sayt (React)

## Ishga tushirish
1. Kompyuterda **Node.js 20+** o'rnatilgan bo'lsin (nodejs.org).
2. Papkada terminal oching va yozing:
   ```
   npm install
   npm run dev
   ```
3. Brauzerda `http://localhost:5173` ni oching.

Internetga joylash uchun: `npm run build` — tayyor sayt `dist/` papkada bo'ladi.
Vercel, Netlify yoki Cloudflare Pages uchun sozlamalar tayyor (`vercel.json`, `public/_redirects`).

## 1. Maktab ma'lumotlari — `src/config.js`
Telefon, Telegram, Instagram, manzil, Google xarita va domenni shu yerga yozing.
To'ldirilgan ma'lumot avtomatik ravishda Aloqa sahifasi, Telegram tugmasi va pastki qismda chiqadi.

**Formalar:** `FORM_ENDPOINT` ga manzil yozilsa (masalan Formspree), ariza va murojaatlar o'sha yerga yuboriladi.
Bo'sh bo'lsa — namuna rejimi.

## 2. Matnlar — `src/i18n/locales/`
Barcha matnlar 4 tilda: `uz.js`, `en.js`, `ru.js`, `ar.js`. Biror matnni o'zgartirsangiz, to'rttasida ham o'zgartiring.
Saytni kerakli tilda ochish: `?lang=en`, `?lang=ru`, `?lang=ar`.

## 3. Rasmlar va videolar
**Eng oson yo'l:** rasmni `src/images/` papkasiga joy nomi bilan tashlang (masalan `hero.jpg`, `h-about.jpg`) — sayt o'zi ulaydi.
To'liq ro'yxat va rasm yaratish uchun tayyor buyruqlar: `src/images/README.md`.

**Doimiy (hamma ko'radi):** faylni `public/media/` ga tashlang va `src/data/media.js` da ulang:
```js
export const MEDIA = {
  hero: 'hero.mp4',
  b1: 'bino.jpg',
}
```
**Tez sinab ko'rish (faqat o'z brauzeringizda):** saytni bir marta `?admin` bilan oching (masalan `localhost:5173/?admin`) —
pastda "Rasm joylash rejimi" tugmasi chiqadi. Oddiy tashrif buyuruvchilar bu tugmani ko'rmaydi.
Rejim yoqilganda har bir joyda uning nomi (masalan `b1`) ham ko'rinadi.

### Rasm joylari ro'yxati
| Joy nomi | Nima uchun |
|---|---|
| `h-about` | Maktab binosi yoki jamoa surati |
| `h-mission` | Dars jarayoni, yaqin kadr |
| `h-director` | Direktor portreti |
| `h-adm` | Birinchi qo‘ng‘iroq / maktab darvozasi |
| `h-contact` | Maktab kirish qismi |
| `map` | Xarita skrinshoti yoki bino surati |
| `h-edu` | Dars jarayoni, keng kadr |
| `t-report` | Ota-ona va ustoz uchrashuvi |
| `l1` | Boshlang‘ich sinf |
| `l2` | O‘rta sinf |
| `l3` | Yuqori sinf |
| `h-gal` | Eng chiroyli umumiy kadr |
| `b1` | Bino tashqi ko‘rinishi (3 qavat) |
| `b2` | Sinfxona, elektron doska |
| `b3` | Kompyuter xonasi |
| `b4` | Kutubxona |
| `b5` | Oshxona yoki sport zali |
| `cta` | Baxtli o‘quvchilar guruhi |
| `h-life` | Tanaffus, hovli, quvnoq bolalar |
| `h-news` | Tadbirdan lavha |
| `h-res` | Bitiruvchilar yoki taqdirlash marosimi |
| `h-teach` | Ustozlar jamoasi surati |
| `hero` | Bosh video: maktab binosi yoki darsdan lavha (gorizontal, 1920×1080) |
| `quote` | Ota-ona yoki o‘quvchi surati |
| `director` | Direktor surati |
| `p-math` | Matematika darsi |
| `p-eng` | Ingliz tili darsi |
| `p-sci` | Laboratoriya / tabiiy fanlar |
| `p-ielts` | IELTS mashg‘uloti |
| `p-robo` | Robototexnika / IT |
| `p-arts` | Sport yoki san’at |
| `d1` | Ertalab: o‘quvchilar maktabga kelmoqda |
| `d2` | Dars: elektron doska oldida |
| `d3` | Tushlik: oshxona |
| `d4` | Ingliz tili / speaking club |
| `d5` | To‘garaklar va sport |
| `t0 … t7` | Ustozlar suratlari (tartib bo‘yicha) |
| `c1 … c8` | To‘garaklar |
| `n0 … n5` | Yangiliklar |
| `g0 … g11` | Galereya |
| `s1 … s4` | Faxriylar devori |

## 4. Domen
`src/config.js` dagi `domain`, `index.html` dagi `noorschool.uz` havolalari va `public/sitemap.xml`, `public/robots.txt` ni haqiqiy domenga almashtiring.

## Texnologiyalar
React 19 + Vite · GSAP + ScrollTrigger · Lenis (silliq scroll) · Framer Motion · React Router · i18next (4 til, arabcha RTL)

## Tuzilma
- `src/pages/` — sahifalar · `src/sections/` — bosh sahifa bo'limlari · `src/components/` — umumiy qismlar
- `src/styles/global.css` — ranglar va dizayn · `src/data/content.js` — raqamlar va tuzilma
