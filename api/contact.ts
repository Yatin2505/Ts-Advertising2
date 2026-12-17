// Vercel version of POST /api/contact. Same rules as src/worker/index.ts and
// src/lib/validate.ts. It is a demo: the message is checked but not saved.

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const TOPICS = ['sales', 'support', 'partnerships', 'careers', 'press']

type Req = { method?: string; body?: unknown }
type Res = { status: (code: number) => { json: (body: unknown) => void } }

function validateEmail(email: string): string | undefined {
  if (!email.trim()) return 'Enter your email address.'
  if (!EMAIL_RE.test(email.trim())) return 'Enter a valid email address, like you@company.com.'
  return undefined
}

export default function handler(req: Req, res: Res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Use POST.' })
  let raw = req.body
  if (typeof raw === 'string') {
    try {
      raw = JSON.parse(raw)
    } catch {
      raw = null
    }
  }
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return res.status(400).json({ error: 'Send a JSON body.' })
  if (JSON.stringify(raw).length > 16 * 1024) return res.status(413).json({ error: 'Request is too large.' })

  const body = raw as Record<string, unknown>
  const errors: Record<string, string> = {}
  const name = String(body.name ?? '').trim()
  if (name.length < 2) errors.name = 'Enter your full name.'
  else if (name.length > 80) errors.name = 'Keep your name under 80 characters.'
  const email = validateEmail(String(body.email ?? ''))
  if (email) errors.email = email
  if (String(body.company ?? '').length > 100) errors.company = 'Keep the company name under 100 characters.'
  if (!TOPICS.includes(String(body.topic ?? ''))) errors.topic = 'Choose a topic.'
  const msg = String(body.message ?? '').trim()
  if (msg.length < 20) errors.message = `Write at least 20 characters (${msg.length} so far).`
  else if (msg.length > 2000) errors.message = 'Keep your message under 2,000 characters.'

  if (Object.keys(errors).length) return res.status(422).json({ error: 'Check the highlighted fields.', errors })
  const ref = `TS-${Date.now().toString(36).toUpperCase().slice(-6)}`
  return res.status(201).json({ ok: true, demo: true, ref })
}
