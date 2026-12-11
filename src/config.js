/* ============================================================
   MAKTAB MA'LUMOTLARI — shu faylni to'ldiring.
   Bo'sh qoldirilgan maydon saytda namuna sifatida ko'rinadi.
   ============================================================ */
export const SCHOOL = {
  name: 'Noor School',
  domain: 'https://noorschool.uz', // domen olingach to'g'rilang
  phones: ['+998 93 151 06 04', '+998 93 191 55 03'], // bir nechta raqam bo'lishi mumkin
  telegram: 'noor_school_edu', // t.me/noor_school_edu
  instagram: 'noor_school_edu', // https://instagram.com/noor_school_edu
  email: '', // masalan: 'info@noorschool.uz'
  address: '', // bo'sh bo'lsa — tarjimadagi manzil (Namangan viloyati, Mingbuloq tumani)
  /* Google Maps: xaritada "Ulashish → Xaritani joylashtirish" dagi havola (src="...") */
  mapEmbed: 'https://maps.google.com/maps?q=40.850373,71.462378&z=16&hl=uz&output=embed',
  mapLink: 'https://maps.app.goo.gl/UASV3L2soW7gtepm6', // Google Maps'da ochish
}

/* Formalar qayerga yuborilsin.
   Bo'sh bo'lsa — namuna rejimi (hech qayerga yuborilmaydi).
   Masalan Formspree (formspree.io) yoki o'z serveringiz manzili: 'https://formspree.io/f/xxxxxx' */
/** Telefon raqamidan qo'ng'iroq havolasi: '+998 93 …' → 'tel:+99893…' */
export const telHref = (p) => 'tel:' + p.replace(/[^\d+]/g, '')

export const FORM_ENDPOINT = ''

/* "Rasm joylash rejimi" tugmasi faqat administrator uchun.
   Saytni bir marta  ?admin  bilan oching (masalan: noorschool.uz/?admin) — tugma shu brauzerda paydo bo'ladi.
   Yashirish uchun:  ?admin=off */
export const ADMIN_PARAM = 'admin'
