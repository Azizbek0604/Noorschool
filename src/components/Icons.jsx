const s = { fill: 'none', stroke: '#0B6B2A', strokeWidth: 2.4 }
const ICONS = {
  people: (
    <>
      <circle cx="16" cy="16" r="7" />
      <circle cx="30" cy="20" r="5" />
      <path d="M4 38c1-7 6-11 12-11s11 4 12 11M26 38c.5-5 3-8 7-8s7 3 7 8" />
    </>
  ),
  chart: (
    <>
      <path d="M6 34l10-12 8 7 14-17" />
      <path d="M28 12h10v10" />
    </>
  ),
  globe: (
    <>
      <circle cx="22" cy="22" r="16" />
      <path d="M6 22h32M22 6c5 5 5 27 0 32M22 6c-5 5-5 27 0 32" />
    </>
  ),
  cap: (
    <>
      <path d="M4 18L22 10l18 8-18 8z" />
      <path d="M12 22v9c6 4 14 4 20 0v-9M40 18v10" />
    </>
  ),
  screen: (
    <>
      <rect x="5" y="8" width="34" height="22" rx="3" />
      <path d="M15 38h14M22 30v8" />
    </>
  ),
  teacher: (
    <>
      <circle cx="14" cy="12" r="5" />
      <path d="M4 38c.8-8 4.8-12.5 10-12.5S23.2 30 24 38" />
      <rect x="24" y="6" width="16" height="12" rx="2" />
      <path d="M20 24l8-6" />
    </>
  ),
  arabic: (
    <>
      <path d="M6 10h22a4 4 0 014 4v10a4 4 0 01-4 4H16l-7 6v-6H6a4 4 0 01-4-4V14a4 4 0 014-4z" />
      <path d="M24 18c0 3-2 4.5-5 4.5s-5-1.5-5-4.5M12 18h0M26 30h8a4 4 0 004-4V18" />
    </>
  ),
  heart: <path d="M22 40s-15-8.5-15-21a8.5 8.5 0 0115-5.5A8.5 8.5 0 0137 19c0 12.5-15 21-15 21z" />,
}
export const Icon = ({ name }) => (
  <svg viewBox="0 0 44 44" {...s}>
    {ICONS[name]}
  </svg>
)

export const Check = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#0B6B2A" strokeWidth="2.4">
    <path d="M5 12l4 4 10-10" />
  </svg>
)

export const CheckList = ({ items }) => (
  <ul className="list">
    {items.map((t) => (
      <li key={t}>
        <Check />
        <span>{t}</span>
      </li>
    ))}
  </ul>
)
