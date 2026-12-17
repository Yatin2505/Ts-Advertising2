import { validateContact } from '../src/lib/validate'

// Vercel version of POST /api/contact. Same answers as the Worker in src/worker.
// It is a demo: the message is checked but not saved or sent.

type Req = { method?: string; body?: unknown }
type Res = { status: (code: number) => { json: (body: unknown) => void } }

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
  const input = {
    name: String(body.name ?? ''),
    email: String(body.email ?? ''),
    company: String(body.company ?? ''),
    topic: String(body.topic ?? ''),
    message: String(body.message ?? ''),
  }
  const errors = validateContact(input)
  if (Object.keys(errors).length) return res.status(422).json({ error: 'Check the highlighted fields.', errors })
  const ref = `TS-${Date.now().toString(36).toUpperCase().slice(-6)}`
  return res.status(201).json({ ok: true, demo: true, ref })
}
