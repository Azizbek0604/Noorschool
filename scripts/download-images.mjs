/* ============================================================
   Internetdagi rasmlarni src/images/ papkasiga yuklab olish
   Ishga tushirish:  npm run images
   src/data/media.js dagi https:// bilan boshlanadigan har bir rasm
   src/images/<joy nomi>.jpg bo'lib saqlanadi (masalan c1.jpg, n0.jpg).
   Shundan keyin sayt rasmlarni internetdan emas, o'z papkangizdan oladi.
   Papkada allaqachon bor fayllar qayta yozilmaydi.
   ============================================================ */
import { mkdir, writeFile, readdir } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'
import { MEDIA } from '../src/data/media.js'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const dir = join(root, 'src', 'images')
await mkdir(dir, { recursive: true })
const existing = new Set((await readdir(dir)).map((f) => f.replace(/\.[^.]+$/, '')))

let ok = 0,
  skip = 0,
  fail = 0
for (const [slot, url] of Object.entries(MEDIA)) {
  if (typeof url !== 'string' || !/^https?:\/\//.test(url)) continue
  if (existing.has(slot)) {
    console.log(`•  ${slot} — papkada bor, o'tkazib yuborildi`)
    skip++
    continue
  }
  try {
    const res = await fetch(url)
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    const buf = Buffer.from(await res.arrayBuffer())
    await writeFile(join(dir, `${slot}.jpg`), buf)
    console.log(`✓  ${slot}.jpg  (${Math.round(buf.length / 1024)} KB)`)
    ok++
  } catch (e) {
    console.log(`✗  ${slot} — yuklanmadi: ${e.message}`)
    fail++
  }
}
console.log(`\nTayyor: ${ok} ta yuklandi, ${skip} ta bor edi, ${fail} ta xato.`)
