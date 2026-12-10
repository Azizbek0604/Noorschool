/** "2026–2027" kabi yil oraliqlarini arabcha (RTL) matnda ham to'g'ri tartibda ko'rsatadi. */
export default function Bidi({ text }) {
  return String(text)
    .split(/(\d{4}\s*[–-]\s*\d{4})/)
    .map((p, i) =>
      i % 2 ? (
        <bdi key={i} dir="ltr">
          {p}
        </bdi>
      ) : (
        p
      ),
    )
}
