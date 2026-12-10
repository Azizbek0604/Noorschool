import { useRef, useState, useEffect } from 'react'
import Media from '../components/Media'
import SplitText from '../components/SplitText'
import { PROGRAM_SLOTS } from '../data/content'
import { useL } from '../i18n'
import { gsap, useGSAP, RM } from '../lib/gsap'

/** Kartalar pin qilinib, vertikal scroll bilan gorizontal suriladi. */
export default function Programs() {
  const ref = useRef(null)
  const { t, L } = useL()
  const [free, setFree] = useState(RM)
  useEffect(() => {
    const chk = () => setFree(RM || innerWidth <= 860)
    chk()
    addEventListener('resize', chk)
    return () => removeEventListener('resize', chk)
  }, [])

  useGSAP(
    () => {
      if (free) return
      const tr = ref.current.querySelector('.hz-track')
      const dist = () => tr.scrollWidth - innerWidth + 40
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: ref.current,
          start: 'top top',
          end: () => '+=' + dist(),
          pin: true,
          scrub: 0.8,
          invalidateOnRefresh: true,
        },
      })
      tl.to(tr, { x: () => -dist(), ease: 'none' }, 0).to('.hz-progress i', { scaleX: 1, ease: 'none' }, 0)
      gsap.utils
        .toArray('.prog .media')
        .forEach((m) =>
          gsap.fromTo(
            m,
            { scale: 1.2 },
            {
              scale: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: ref.current,
                start: 'top top',
                end: () => '+=' + dist(),
                scrub: true,
              },
            },
          ),
        )
    },
    { scope: ref, dependencies: [free], revertOnUpdate: true },
  )

  return (
    <section ref={ref} className={`dark hz${free ? ' free' : ''}`}>
      <div className="w hz-head">
        <div>
          <div className="kicker">{t('programs.kicker')}</div>
          <SplitText className="h-l" style={{ maxWidth: '12ch' }} text={t('programs.title')} />
        </div>
      </div>
      <div className="hz-track">
        {L.programs.items.map((p, i) => (
          <article className="prog" key={i}>
            <Media slot={PROGRAM_SLOTS[i][0]} hint={PROGRAM_SLOTS[i][1]} nolabel />
            <div className="bd">
              <span className="tag">{p.tag}</span>
              <h3 className="h-s">{p.t}</h3>
              <p style={{ color: 'rgba(245,241,232,.75)' }}>{p.d}</p>
              <ul>
                {p.li.map((l) => (
                  <li key={l}>{l}</li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
      {!free && (
        <div className="w">
          <div className="hz-progress">
            <i />
          </div>
        </div>
      )}
    </section>
  )
}
