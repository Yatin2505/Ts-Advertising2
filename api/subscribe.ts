// Vercel version of POST /api/subscribe. Same rules as src/worker/index.ts and
// src/lib/validate.ts. It is a demo and does not save the address.

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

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
  const error = validateEmail(String(body.email ?? ''))
  if (error) return res.status(400).json({ error })
  return res.json({ ok: true, demo: true })
}
