import { useCallback, useState } from 'react'
import PageHero from '../components/PageHero'
import { SCHOOL } from '../config'
import { scrollTo } from '../lib/lenis'
import Media from '../components/Media'
import Lightbox from '../components/Lightbox'
import Reveal from '../components/Reveal'
import { GALLERY_AR } from '../data/content'
import { useL } from '../i18n'

export default function Gallery() {
  const { t, L } = useL()
  const items = L.gallery.items
  const n = items.length
  const [open, setOpen] = useState(null)
  const close = useCallback(() => setOpen(null), [])
  const step = useCallback((d) => setOpen((o) => (o == null ? o : (o + d + n) % n)), [n])
  return (
    <>
      <PageHero
        k="gallery"
        slot="h-gal"
        hint="Eng chiroyli umumiy kadr"
        crumb={t('nav.gallery')}
        cta2={SCHOOL.telegram ? { href: `https://t.me/${SCHOOL.telegram}` } : null}
        extra={
          <div className="ph2-panel ph2-chips">
            {L.ph.gallery.chips.map((c, i) => (
              <button key={c} type="button" onClick={() => scrollTo('#lahzalar')}>
                <span>{String(i + 1).padStart(2, '0')}</span>
                {c}
              </button>
            ))}
          </div>
        }
      />
      <section id="lahzalar">
        <div className="w">
          <Reveal className="gal" stagger={0.04}>
            {items.map((h, i) => (
              <Media
                key={i}
                data-rv
                slot={`g${i}`}
                hint={h}
                nolabel
                style={{ aspectRatio: GALLERY_AR[i] }}
                tabIndex={0}
                onClick={() => setOpen(i)}
                onKeyDown={(e) => e.key === 'Enter' && setOpen(i)}
              />
            ))}
          </Reveal>
        </div>
      </section>
      <Lightbox
        slot={open != null ? `g${open}` : null}
        hint={open != null ? items[open] : ''}
        onClose={close}
        onStep={step}
      />
    </>
  )
}
