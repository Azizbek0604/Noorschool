import { forwardRef, useEffect, useState } from 'react'
import { useApp } from '../lib/store'
import { useL } from '../i18n'
import { MEDIA } from '../data/media'

/* src/images/ papkasidagi fayllar avtomatik ulanadi: fayl nomi = joy nomi (masalan hero.jpg, h-about.jpg) */
const LOCAL = Object.fromEntries(
  Object.entries(
    import.meta.glob('../images/*.{jpg,jpeg,png,webp,avif,mp4,webm}', {
      eager: true,
      query: '?url',
      import: 'default',
    }),
  ).map(([path, url]) => [
    path
      .split('/')
      .pop()
      .replace(/\.[^.]+$/, ''),
    { url, video: /\.(mp4|webm)$/i.test(path) },
  ]),
)

const Cam = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="3" y="6" width="18" height="14" rx="2" />
    <circle cx="12" cy="13" r="3.5" />
    <path d="M8 6l2-3h4l2 3" />
  </svg>
)
const isVideo = (s) => /\.(mp4|webm|mov)$/i.test(s)

/**
 * Rasm/video joyi.
 * Tartib: 1) admin brauzerda joylagan fayl  2) src/images/ dagi fayl  3) src/data/media.js  4) chiroyli bo'sh fon.
 */
const Media = forwardRef(function Media(
  { slot, hint, className = '', light, nolabel, eager, controls, style, onClick, ...rest },
  ref,
) {
  const { media, edit, pick } = useApp()
  const { t } = useL()
  hint = hint || t('common.media')
  const up = media[slot]
  const local = LOCAL[slot]
  const file = MEDIA[slot]
  const wanted = up
    ? up.url
    : local
      ? local.url
      : file
        ? /^https?:\/\//.test(file)
          ? file
          : `/media/${file}`
        : null
  /* fayl yuklanmasa (internet yo'q, havola eskirgan) — chiroyli bo'sh fon ko'rsatiladi, buzilgan rasm belgisi emas */
  const [failed, setFailed] = useState(null)
  useEffect(() => setFailed(null), [wanted])
  const src = wanted && failed !== wanted ? wanted : null
  const onError = () => setFailed(wanted)
  const video = up ? up.type.startsWith('video') : local ? local.video : file && isVideo(file)
  const cls = [
    'media',
    light && 'light',
    nolabel && 'nolabel',
    src && 'filled',
    src && video && 'is-video',
    className,
  ]
    .filter(Boolean)
    .join(' ')
  return (
    <figure ref={ref} className={cls} style={style} onClick={edit ? undefined : onClick} {...rest}>
      {src &&
        (video ? (
          controls ? (
            <video src={src} autoPlay controls playsInline preload="auto" onError={onError} />
          ) : (
            <video
              src={src}
              autoPlay
              muted
              loop
              playsInline
              preload={eager ? 'auto' : 'metadata'}
              onError={onError}
            />
          )
        ) : (
          <img src={src} alt={hint} loading={eager ? 'eager' : 'lazy'} decoding="async" onError={onError} />
        ))}
      {!src && (
        <div className="ph">
          <span>
            <Cam />
            {hint}
          </span>
        </div>
      )}
      {edit && (
        <button
          className="up"
          type="button"
          aria-label={`${hint} — ${t('common.upload')}`}
          onClick={(e) => {
            e.stopPropagation()
            pick(slot)
          }}
        >
          <span>
            <b>{t('common.uploadTitle')}</b>
            {t('common.uploadHint')}
            <small className="slotname">{slot}</small>
          </span>
        </button>
      )}
    </figure>
  )
})
export default Media
