import i18n from '../i18n'
import { ADMIN_PARAM } from '../config'
import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react'

/* IndexedDB: foydalanuvchi joylagan rasm/videolar shu brauzerda saqlanadi */
const DB = 'noor-media',
  STORE = 'm'
const openDB = () =>
  new Promise((res) => {
    try {
      const r = indexedDB.open(DB, 1)
      r.onupgradeneeded = () => r.result.createObjectStore(STORE)
      r.onsuccess = () => res(r.result)
      r.onerror = () => res(null)
    } catch {
      res(null)
    }
  })
const tx = (db, mode, fn) =>
  new Promise((res) => {
    if (!db) return res(null)
    try {
      const t = db.transaction(STORE, mode)
      const q = fn(t.objectStore(STORE))
      t.oncomplete = () => res(q?.result ?? null)
      t.onerror = () => res(null)
    } catch {
      res(null)
    }
  })

const Ctx = createContext(null)

export function AppProvider({ children }) {
  const [media, setMedia] = useState({}) // slot -> { url, type }
  const [edit, setEdit] = useState(false)
  /* admin rejimi: ?admin bilan bir marta ochilsa, shu brauzerda eslab qolinadi */
  const [admin] = useState(() => {
    try {
      const q = new URLSearchParams(location.search)
      if (q.has(ADMIN_PARAM)) localStorage.setItem('noor-admin', q.get(ADMIN_PARAM) === 'off' ? '0' : '1')
      return localStorage.getItem('noor-admin') === '1'
    } catch {
      return false
    }
  })
  const [toastMsg, setToastMsg] = useState(null)
  const dbRef = useRef(null)
  const picker = useRef(null)
  const target = useRef(null)
  const tt = useRef()

  const toast = useCallback((m) => {
    setToastMsg({ m, k: Date.now() })
    clearTimeout(tt.current)
    tt.current = setTimeout(() => setToastMsg(null), 2800)
  }, [])

  useEffect(() => {
    let alive = true
    openDB().then(async (db) => {
      dbRef.current = db
      if (!db) return
      const keys = await tx(db, 'readonly', (s) => s.getAllKeys())
      const vals = await tx(db, 'readonly', (s) => s.getAll())
      if (!alive || !keys) return
      const next = {}
      keys.forEach((k, i) => {
        const b = vals[i]
        if (b) next[k] = { url: URL.createObjectURL(b), type: b.type }
      })
      setMedia(next)
    })
    return () => {
      alive = false
    }
  }, [])

  useEffect(() => {
    document.body.classList.toggle('edit', edit)
  }, [edit])

  const pick = useCallback((slot) => {
    target.current = slot
    if (picker.current) {
      picker.current.value = ''
      picker.current.click()
    }
  }, [])

  const onFile = async (e) => {
    const f = e.target.files?.[0]
    const slot = target.current
    if (!f || !slot) return
    if (f.size > 200 * 1024 * 1024) return toast(i18n.t('common.tooBig'))
    setMedia((m) => {
      m[slot] && URL.revokeObjectURL(m[slot].url)
      return { ...m, [slot]: { url: URL.createObjectURL(f), type: f.type } }
    })
    await tx(dbRef.current, 'readwrite', (s) => s.put(f, slot))
    toast(i18n.t(dbRef.current ? 'common.saved' : 'common.savedTemp'))
  }

  const clearAll = async () => {
    await tx(dbRef.current, 'readwrite', (s) => s.clear())
    Object.values(media).forEach((v) => URL.revokeObjectURL(v.url))
    setMedia({})
    toast(i18n.t('common.cleared'))
  }

  return (
    <Ctx.Provider value={{ media, edit, setEdit, admin, pick, clearAll, toast, toastMsg }}>
      {children}
      <input ref={picker} type="file" accept="image/*,video/*" hidden onChange={onFile} />
    </Ctx.Provider>
  )
}

export const useApp = () => useContext(Ctx)
