import { validateEmail } from '../src/lib/validate'

// Vercel version of POST /api/subscribe. It checks the address and says OK.
// It is a demo and does not save the address.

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
  const error = validateEmail(String(body.email ?? ''))
  if (error) return res.status(400).json({ error })
  return res.json({ ok: true, demo: true })
}
