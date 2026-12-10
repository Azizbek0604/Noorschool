import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { useL } from '../i18n'
import { FORM_ENDPOINT } from '../config'

/* FORM_ENDPOINT bo'lsa — ma'lumot o'sha manzilga yuboriladi; bo'lmasa namuna rejimi */
async function send(kind, data) {
  if (!FORM_ENDPOINT) {
    await new Promise((r) => setTimeout(r, 600))
    return
  }
  const res = await fetch(FORM_ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({ form: kind, ...data, page: location.href, lang: document.documentElement.lang }),
  })
  if (!res.ok) throw new Error('send failed')
}

const phoneOk = (v) => v.replace(/\D/g, '').length >= 12
const Done = ({ title, text, again, onReset }) => (
  <motion.div
    className="done-msg"
    role="status"
    initial={{ opacity: 0, scale: 0.94 }}
    animate={{ opacity: 1, scale: 1 }}
  >
    <svg width="80" height="80" viewBox="0 0 80 80" style={{ margin: '0 auto 20px' }}>
      <circle cx="40" cy="40" r="38" fill="#0B6B2A" />
      <motion.path
        d="M24 41l10 10 22-22"
        stroke="#fff"
        strokeWidth="6"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      />
    </svg>
    <h3 className="h-s" style={{ marginBottom: 10 }}>
      {title}
    </h3>
    <p className="muted">{text}</p>
    <button className="btn b-line" type="button" style={{ marginTop: 22 }} onClick={onReset}>
      {again}
    </button>
  </motion.div>
)
const Err = ({ show, children }) => (
  <AnimatePresence>
    {show && (
      <motion.span
        className="err"
        initial={{ opacity: 0, y: -4 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0 }}
      >
        {children}
      </motion.span>
    )}
  </AnimatePresence>
)
const telFocus = (set) => (e) => {
  if (!e.target.value) set('+998 ')
}

export function AdmissionForm() {
  const { t, L } = useL()
  const F = L.forms
  const empty = { name: '', phone: '', grade: '', slot: '', tour: false }
  const [v, setV] = useState(empty)
  const [bad, setBad] = useState({})
  const [done, setDone] = useState(false)
  const [busy, setBusy] = useState(false)
  const [err, setErr] = useState(false)
  const set = (k) => (val) => {
    setV((s) => ({ ...s, [k]: val }))
    setBad((b) => ({ ...b, [k]: false }))
  }
  const days = useMemo(() => {
    const out = []
    const d = new Date()
    while (out.length < 4) {
      d.setDate(d.getDate() + 1)
      if (d.getDay() !== 0)
        out.push({
          v: d.toDateString(),
          l: `${F.days[(d.getDay() + 6) % 7]}, ${d.getDate()}.${String(d.getMonth() + 1).padStart(2, '0')}`,
        })
    }
    return out
  }, [F.days])
  const submit = async (e) => {
    e.preventDefault()
    if (busy) return
    const b = { name: v.name.trim().length < 2, phone: !phoneOk(v.phone), grade: !v.grade }
    setBad(b)
    if (Object.values(b).some(Boolean)) {
      e.currentTarget.querySelector(`#a-${Object.keys(b).find((k) => b[k])}`)?.focus()
      return
    }
    setBusy(true)
    setErr(false)
    try {
      await send('ariza', v)
      setDone(true)
    } catch {
      setErr(true)
    } finally {
      setBusy(false)
    }
  }
  return (
    <form className="form" noValidate onSubmit={submit}>
      {done ? (
        <Done
          title={F.admDone}
          text={FORM_ENDPOINT ? F.admDoneLive : F.admDoneP}
          again={F.again}
          onReset={() => {
            setV(empty)
            setDone(false)
          }}
        />
      ) : (
        <div className="fields">
          <h3 className="h-m" style={{ fontSize: 'clamp(28px,2.6vw,40px)' }}>
            {F.admTitle}
          </h3>
          <div className={`f${bad.name ? ' bad' : ''}`}>
            <label htmlFor="a-name">{F.parent}</label>
            <input
              id="a-name"
              autoComplete="name"
              placeholder={F.parentPh}
              value={v.name}
              onChange={(e) => set('name')(e.target.value)}
            />
            <Err show={bad.name}>{F.parentErr}</Err>
          </div>
          <div className="row2">
            <div className={`f${bad.phone ? ' bad' : ''}`}>
              <label htmlFor="a-phone">{F.phone}</label>
              <input
                id="a-phone"
                type="tel"
                inputMode="tel"
                placeholder="+998 90 123 45 67"
                value={v.phone}
                onFocus={telFocus(set('phone'))}
                onChange={(e) => set('phone')(e.target.value)}
              />
              <Err show={bad.phone}>{F.phoneErr}</Err>
            </div>
            <div className={`f${bad.grade ? ' bad' : ''}`}>
              <label htmlFor="a-grade">{F.grade}</label>
              <select id="a-grade" value={v.grade} onChange={(e) => set('grade')(e.target.value)}>
                <option value="">{F.choose}</option>
                {Array.from({ length: 11 }, (_, i) => (
                  <option key={i} value={i + 1}>
                    {t('forms.gradeN', { n: i + 1 })}
                  </option>
                ))}
              </select>
              <Err show={bad.grade}>{F.gradeErr}</Err>
            </div>
          </div>
          <div className="f">
            <span style={{ fontWeight: 600, fontSize: 15 }}>{F.day}</span>
            <div className="slots">
              {days.map((d) => (
                <label key={d.v}>
                  <input
                    type="radio"
                    name="slot"
                    checked={v.slot === d.v}
                    onChange={() => set('slot')(d.v)}
                  />
                  <span>{d.l}</span>
                </label>
              ))}
            </div>
          </div>
          <label className="check">
            <input type="checkbox" checked={v.tour} onChange={(e) => set('tour')(e.target.checked)} />{' '}
            {F.tour}
          </label>
          {err && (
            <p className="form-err" role="alert">
              {F.error}
            </p>
          )}
          <button className="btn b-green" type="submit" disabled={busy} aria-busy={busy}>
            {busy ? F.sending : F.send}
            <span className="ar">↗</span>
          </button>
        </div>
      )}
    </form>
  )
}

const TYPES = ['taklif', 'talab', 'shikoyat', 'rahmat']

export function FeedbackForm() {
  const { t, L } = useL()
  const F = L.forms
  const empty = { type: 'taklif', topic: 0, cls: '', msg: '', anon: false, name: '', phone: '' }
  const [v, setV] = useState(empty)
  const [bad, setBad] = useState({})
  const [done, setDone] = useState(false)
  const [busy, setBusy] = useState(false)
  const [err, setErr] = useState(false)
  const set = (k) => (val) => {
    setV((s) => ({ ...s, [k]: val }))
    setBad((b) => ({ ...b, [k]: false }))
  }
  const submit = async (e) => {
    e.preventDefault()
    if (busy) return
    const b = {
      msg: v.msg.trim().length < 10,
      name: !v.anon && v.name.trim().length < 2,
      phone: !v.anon && !phoneOk(v.phone),
    }
    setBad(b)
    if (Object.values(b).some(Boolean)) return
    setBusy(true)
    setErr(false)
    const data = { ...v, topic: F.topics[v.topic], ...(v.anon ? { name: '', phone: '' } : {}) }
    try {
      await send('murojaat', data)
      setDone(true)
    } catch {
      setErr(true)
    } finally {
      setBusy(false)
    }
  }
  return (
    <form className="form" noValidate onSubmit={submit}>
      {done ? (
        <Done
          title={t('forms.fbDone', { label: F.types[v.type][1] })}
          text={FORM_ENDPOINT ? F.fbDoneLive : F.fbDoneP}
          again={F.fbAgain}
          onReset={() => {
            setV(empty)
            setDone(false)
          }}
        />
      ) : (
        <div className="fields">
          <fieldset className="f seg">
            <legend>{F.type}</legend>
            {TYPES.map((k) => (
              <label key={k}>
                <input type="radio" name="fbtype" checked={v.type === k} onChange={() => set('type')(k)} />
                <span>{F.types[k][0]}</span>
              </label>
            ))}
          </fieldset>
          <div className="row2">
            <div className="f">
              <label htmlFor="fb-topic">{F.topic}</label>
              <select id="fb-topic" value={v.topic} onChange={(e) => set('topic')(+e.target.value)}>
                {F.topics.map((o, i) => (
                  <option key={i} value={i}>
                    {o}
                  </option>
                ))}
              </select>
            </div>
            <div className="f">
              <label htmlFor="fb-class">{F.cls}</label>
              <select id="fb-class" value={v.cls} onChange={(e) => set('cls')(e.target.value)}>
                <option value="">{F.hide}</option>
                {F.clsOpts.map((o, i) => (
                  <option key={i} value={i + 1}>
                    {o}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <div className={`f${bad.msg ? ' bad' : ''}`}>
            <label htmlFor="fb-msg">{F.msg}</label>
            <textarea
              id="fb-msg"
              rows={5}
              placeholder={F.msgPh}
              value={v.msg}
              onChange={(e) => set('msg')(e.target.value)}
            />
            <Err show={bad.msg}>{F.msgErr}</Err>
          </div>
          <label className="check">
            <input type="checkbox" checked={v.anon} onChange={(e) => set('anon')(e.target.checked)} />{' '}
            {F.anon}
          </label>
          <AnimatePresence initial={false}>
            {!v.anon && (
              <motion.div
                className="row2"
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                style={{ overflow: 'hidden' }}
              >
                <div className={`f${bad.name ? ' bad' : ''}`}>
                  <label htmlFor="fb-name">{F.name}</label>
                  <input
                    id="fb-name"
                    placeholder={F.namePh}
                    value={v.name}
                    onChange={(e) => set('name')(e.target.value)}
                  />
                  <Err show={bad.name}>{F.nameErr}</Err>
                </div>
                <div className={`f${bad.phone ? ' bad' : ''}`}>
                  <label htmlFor="fb-phone">{F.phone}</label>
                  <input
                    id="fb-phone"
                    type="tel"
                    inputMode="tel"
                    placeholder="+998 90 123 45 67"
                    value={v.phone}
                    onFocus={telFocus(set('phone'))}
                    onChange={(e) => set('phone')(e.target.value)}
                  />
                  <Err show={bad.phone}>{F.phoneErrShort}</Err>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
          {err && (
            <p className="form-err" role="alert">
              {F.error}
            </p>
          )}
          <button className="btn b-green" type="submit" disabled={busy} aria-busy={busy}>
            {busy ? F.sending : F.fbSend}
            <span className="ar">↗</span>
          </button>
        </div>
      )}
    </form>
  )
}
