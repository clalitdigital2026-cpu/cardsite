import { motion } from 'framer-motion'
import { ArrowRight, Download, Link2, Loader2, MessageCircle, Send, Share } from 'lucide-react'
import { useEffect, useMemo, useRef, useState } from 'react'
import { PERSONAL_FONTS, fontString } from '../lib/fonts'
import { drawCard, loadCard, loadPersonalFont, renderPng, type CardArt } from '../lib/render'
import { canShareFiles, copyLink, download, isTouch, nativeShare, shareWhatsApp, type Outcome } from '../lib/share'
import type { Card, Personal } from '../lib/types'
import { HeartButton } from './HeartButton'

const MAX_CHARS = 220
const MAX_LINES = 6

const MESSAGES: Record<Outcome, string> = {
  shared: 'יצא לדרך. עכשיו מחכים לשני וי כחולים.',
  cancelled: '',
  retry: 'התמונה מוכנה. לחיצה אחת נוספת והיא יוצאת.',
  'copied-image': 'התמונה הועתקה ווואטסאפ נפתח. בוחרים צ׳אט ומדביקים (Ctrl+V או ⌘V).',
  downloaded: 'הכרטיס נשמר במכשיר. נשאר רק לצרף אותו להודעה.',
  'copied-link': 'הקישור לכרטיס המקורי הועתק (בלי ההקדשה האישית).',
  failed: 'משהו השתבש. שווה לנסות שוב.',
}

// טקסט שהתחילו לכתוב לא הולך לאיבוד אם סוגרים בטעות וחוזרים.
const drafts = new Map<string, Personal>()

export function Editor({ card, onClose }: { card: Card; onClose: () => void }) {
  const area = card.personalTextArea
  const [personal, setPersonal] = useState<Personal>(
    () => drafts.get(card.id) ?? { text: '', font: area.font, scale: 1, color: area.colors[0] },
  )
  const [art, setArt] = useState<CardArt | null>(null)
  const [loadError, setLoadError] = useState(false)
  const [attempt, setAttempt] = useState(0)
  const [shrunk, setShrunk] = useState(false)
  const [busy, setBusy] = useState(false)
  const [message, setMessage] = useState('')
  const canvas = useRef<HTMLCanvasElement>(null)
  const dialog = useRef<HTMLDivElement>(null)
  const ready = useRef<{ key: string; blob: Promise<Blob>; value?: Blob } | null>(null)

  const update = (patch: Partial<Personal>) => {
    setMessage('')
    setPersonal((p) => {
      const next = { ...p, ...patch }
      drafts.set(card.id, next)
      return next
    })
  }

  useEffect(() => {
    let live = true
    setLoadError(false)
    loadCard(card).then((a) => live && setArt(a), () => live && setLoadError(true))
    return () => void (live = false)
  }, [card, attempt])

  // תצוגה מקדימה: אותה פונקציית ציור ואותה רזולוציה כמו הקובץ הנשלח.
  useEffect(() => {
    if (!art) return
    let live = true
    loadPersonalFont(personal).then(() => {
      if (live && canvas.current) setShrunk(drawCard(canvas.current, card, art, personal).shrunk)
    })
    return () => void (live = false)
  }, [art, card, personal])

  const key = useMemo(() => JSON.stringify(personal), [personal])
  const prepare = () => {
    if (ready.current?.key !== key) {
      const entry: { key: string; blob: Promise<Blob>; value?: Blob } = { key, blob: renderPng(card, personal) }
      entry.blob.then((b) => (entry.value = b), () => ready.current === entry && (ready.current = null))
      ready.current = entry
    }
    return ready.current!
  }

  // הקובץ מוכן מראש, כי Safari פותח את תפריט השיתוף רק מיד אחרי לחיצה.
  useEffect(() => {
    if (!art) return
    const t = setTimeout(prepare, 250)
    return () => clearTimeout(t)
  }, [art, key]) // eslint-disable-line

  const run = async (action: (blob: Blob) => Promise<Outcome> | Outcome) => {
    if (busy) return
    setMessage('')
    setBusy(true)
    try {
      const p = prepare()
      setMessage(MESSAGES[await action(p.value ?? (await p.blob))])
    } catch {
      setMessage(MESSAGES.failed)
    } finally {
      setBusy(false)
    }
  }

  const shareable = useMemo(canShareFiles, [])
  const touch = useMemo(isTouch, [])
  const sendMain = () => run((b) => (touch && shareable ? nativeShare(b, card) : shareWhatsApp(b, card)))

  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null
    const { overflow } = document.body.style
    document.body.style.overflow = 'hidden'
    dialog.current?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = overflow
      window.removeEventListener('keydown', onKey)
      requestAnimationFrame(() => previous?.focus({ preventScroll: true }))
    }
  }, [onClose])

  const setText = (value: string) => update({ text: value.split('\n').slice(0, MAX_LINES).join('\n').slice(0, MAX_CHARS) })

  return (
    <motion.div
      ref={dialog}
      role="dialog"
      aria-modal="true"
      aria-label={`עריכת הכרטיס: ${card.originalText}`}
      tabIndex={-1}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.16 }}
      className="fixed inset-0 z-40 overflow-y-auto overscroll-contain bg-white outline-none"
    >
      <div className="sticky top-0 z-10 bg-white">
        <div className="mx-auto flex h-14 max-w-[1240px] items-center justify-between px-3 sm:px-6 lg:h-16">
          <button type="button" onClick={onClose} className="flex h-11 items-center gap-2 rounded-full px-3 text-[15px] font-medium hover:bg-neutral-100">
            <ArrowRight size={19} aria-hidden /> לכל הכרטיסים
          </button>
          <HeartButton id={card.id} className="hover:bg-neutral-100" />
        </div>
      </div>

      <div className="mx-auto grid max-w-[1240px] gap-x-16 px-4 sm:px-6 lg:min-h-[calc(100dvh-4rem)] lg:grid-cols-[minmax(0,1fr)_420px] lg:items-center lg:pb-8">
        <div className="flex justify-center lg:sticky lg:top-16">
          <motion.div
            initial={{ scale: 0.97 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.22 }}
            className="relative aspect-[4/5] h-[min(46dvh,460px)] overflow-hidden rounded-card lg:h-[min(calc(100dvh-7rem),820px)]"
            style={{ backgroundColor: card.backgroundColor }}
          >
            <canvas
              ref={canvas}
              width={1080}
              height={1350}
              data-ready={!!art}
              role="img"
              aria-label={`${card.originalText}. ${card.alt}${personal.text.trim() ? ` הקדשה: ${personal.text}` : ''}`}
              className={`block size-full transition-opacity duration-150 ${art ? '' : 'opacity-0'}`}
            />
            {loadError && (
              <div className="absolute inset-0 grid place-content-center gap-3 bg-paper p-6 text-center">
                <p>הכרטיס לא נטען. כנראה הרשת מתקררת.</p>
                <button type="button" onClick={() => setAttempt((n) => n + 1)} className="rounded-full bg-ink px-5 py-2.5 font-semibold text-white">
                  לנסות שוב
                </button>
              </div>
            )}
          </motion.div>
        </div>

        <div className="mx-auto w-full max-w-[460px] pt-4 lg:pt-0">
          <h2 className="text-2xl font-extrabold tracking-tight lg:text-[28px]">רוצה להוסיף קצת משלך?</h2>

          <div className="relative mt-3">
            <textarea
              value={personal.text}
              onChange={(e) => setText(e.target.value)}
              rows={3}
              maxLength={MAX_CHARS}
              dir={personal.text ? 'auto' : 'rtl'}
              aria-label="טקסט אישי"
              aria-describedby="personal-note"
              placeholder="משהו אישי. או משהו שיצטטו נגדך."
              className="block w-full resize-none rounded-card border border-neutral-300 p-3.5 pb-8 text-right text-[17px] leading-snug outline-none placeholder:text-mute focus:border-ink"
            />
            <div className="absolute right-3.5 bottom-2 left-3.5 flex justify-between text-[13px] text-mute">
              <span id="personal-note" aria-live="polite">
                {shrunk ? 'הקטנו קצת, כדי שהכול ייכנס.' : `${personal.text.length}/${MAX_CHARS}`}
              </span>
              {personal.text && (
                <button type="button" onClick={() => update({ text: '' })} className="font-medium text-ink underline underline-offset-2">
                  למחוק הכול
                </button>
              )}
            </div>
          </div>

          <div role="radiogroup" aria-label="גופן" className="mt-4 grid grid-cols-4 gap-2">
            {PERSONAL_FONTS.map((f) => {
              const on = personal.font === f.key
              return (
                <button
                  key={f.key}
                  type="button"
                  role="radio"
                  aria-checked={on}
                  aria-label={f.label}
                  onClick={() => update({ font: f.key })}
                  className={`flex h-16 flex-col items-center justify-center rounded-card border transition-colors ${on ? 'border-ink ring-1 ring-ink' : 'border-line hover:border-ink'}`}
                >
                  <span className="leading-none" style={{ font: fontString(f.key, 21 * f.optical) }}>אהובה</span>
                  <span className="mt-1.5 text-[11px] leading-none text-mute" dir="ltr">{f.label}</span>
                </button>
              )
            })}
          </div>

          <div className="mt-4 flex items-center gap-6">
            <label className="flex flex-1 items-center gap-3">
              <span className="text-sm font-medium" aria-hidden>א</span>
              <input
                type="range"
                className="slider"
                min={0.6}
                max={1.6}
                step={0.05}
                value={personal.scale}
                onChange={(e) => update({ scale: Number(e.target.value) })}
                aria-label="גודל הטקסט"
                aria-valuetext={`${Math.round(personal.scale * 100)} אחוז`}
              />
              <span className="text-2xl font-medium" aria-hidden>א</span>
            </label>
            <div role="radiogroup" aria-label="צבע הטקסט" className="flex gap-1">
              {area.colors.map((c, i) => (
                <button
                  key={c}
                  type="button"
                  role="radio"
                  aria-checked={personal.color === c}
                  aria-label={`צבע ${i + 1} מתוך ${area.colors.length}`}
                  onClick={() => update({ color: c })}
                  className={`grid size-10 place-items-center rounded-full border-2 ${personal.color === c ? 'border-ink' : 'border-transparent'}`}
                >
                  <span className="size-7 rounded-full border border-black/20" style={{ backgroundColor: c }} />
                </button>
              ))}
            </div>
          </div>

          <div className="sticky bottom-0 -mx-4 bg-white px-4 pt-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] lg:static lg:mx-0 lg:px-0 lg:pb-0">
            <p role="status" className={`text-center text-[15px] font-medium ${message ? 'mb-3 rounded-card bg-paper px-3 py-2.5' : ''}`}>
              {message}
            </p>
            <button
              type="button"
              onClick={sendMain}
              disabled={!art}
              className="flex h-14 w-full items-center justify-center gap-2.5 rounded-full bg-ink text-lg font-bold text-white transition active:scale-[0.98] disabled:opacity-40"
            >
              {busy ? <Loader2 size={20} className="animate-spin" aria-hidden /> : <Send size={19} className="-scale-x-100" aria-hidden />}
              יאללה, לשלוח!
            </button>
          </div>
          <div className="pb-4 lg:pb-0">
            <div className={`grid lg:mt-2 ${shareable ? 'grid-cols-4' : 'grid-cols-3'}`}>
              <Action icon={<MessageCircle size={20} />} label="וואטסאפ" disabled={!art} onClick={() => run((b) => shareWhatsApp(b, card))} />
              {shareable && <Action icon={<Share size={20} />} label="שיתוף" disabled={!art} onClick={() => run((b) => nativeShare(b, card))} />}
              <Action icon={<Download size={20} />} label="הורדה" disabled={!art} onClick={() => run((b) => download(b, card))} />
              <Action icon={<Link2 size={20} />} label="העתקת קישור" onClick={async () => setMessage(MESSAGES[await copyLink(card)])} />
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

function Action({ icon, label, ...props }: { icon: React.ReactNode; label: string; disabled?: boolean; onClick: () => void }) {
  return (
    <button type="button" {...props} className="flex flex-col items-center gap-1.5 rounded-card py-2.5 text-[13px] font-medium hover:bg-neutral-100 disabled:opacity-40">
      {icon}
      {label}
    </button>
  )
}
