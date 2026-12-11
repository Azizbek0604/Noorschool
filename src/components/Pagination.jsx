import { useL } from '../i18n'

/**
 * Sahifalash tugmalari: ‹ 1 2 3 ›
 *
 *   <Pagination page={2} pages={3} onChange={(p) => ...} />
 *
 * page  — joriy sahifa (1 dan boshlanadi)
 * pages — jami sahifalar soni; 1 ta bo'lsa hech narsa ko'rsatilmaydi
 */
export default function Pagination({ page, pages, onChange }) {
  const { t, rtl } = useL()
  if (pages < 2) return null
  const go = (p) => p >= 1 && p <= pages && p !== page && onChange(p)
  const prev = rtl ? '→' : '←'
  const next = rtl ? '←' : '→'
  return (
    <nav className="pager" aria-label={t('common.pages')}>
      <button
        type="button"
        className="pager-arrow"
        onClick={() => go(page - 1)}
        disabled={page === 1}
        aria-label={t('common.prev')}
      >
        {prev}
      </button>
      {Array.from({ length: pages }, (_, i) => i + 1).map((p) => (
        <button
          key={p}
          type="button"
          className={p === page ? 'on' : ''}
          aria-current={p === page ? 'page' : undefined}
          onClick={() => go(p)}
        >
          {p}
        </button>
      ))}
      <button
        type="button"
        className="pager-arrow"
        onClick={() => go(page + 1)}
        disabled={page === pages}
        aria-label={t('common.next')}
      >
        {next}
      </button>
    </nav>
  )
}
