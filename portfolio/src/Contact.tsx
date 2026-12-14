import { useState, type FormEvent } from 'react'
import { Send } from 'lucide-react'
const ENDPOINT = import.meta.env.VITE_FORMSPREE_ENDPOINT as string | undefined
type S = { kind: 'idle' | 'sending' | 'ok' | 'error'; msg?: string }
const field = 'w-full rounded-xl border border-line bg-card px-4 py-3 text-sm outline-none transition focus:border-blue'
export default function Contact() {
  const [s, setS] = useState<S>({ kind: 'idle' })
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    if (!ENDPOINT || ENDPOINT.includes('your_form_id')) {
      setS({ kind: 'error', msg: 'Contact form is not configured yet. Please email me directly.' }); return
    }
    setS({ kind: 'sending' })
    try {
      const r = await fetch(ENDPOINT, { method: 'POST', headers: { Accept: 'application/json' }, body: new FormData(form) })
      if (!r.ok) throw new Error()
      form.reset(); setS({ kind: 'ok', msg: 'Message sent. Thank you!' })
    } catch { setS({ kind: 'error', msg: 'Could not send your message. Please try again or email me directly.' }) }
  }
  return (
    <form onSubmit={submit} className="grid gap-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <input name="name" required placeholder="Name" className={field} />
        <input name="email" type="email" required placeholder="Email" className={field} />
      </div>
      <input name="subject" required placeholder="Subject" className={field} />
      <textarea name="message" required rows={5} placeholder="Message" className={field} />
      <button disabled={s.kind === 'sending'} className="btn btn-primary w-fit disabled:opacity-60">
        {s.kind === 'sending' ? 'Sending…' : 'Send message'} <Send size={16} />
      </button>
      {s.msg && <p role="status" className={s.kind === 'ok' ? 'text-sm text-blue' : 'text-sm text-red-400'}>{s.msg}</p>}
    </form>
  )
}
