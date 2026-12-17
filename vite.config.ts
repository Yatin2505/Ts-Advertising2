import { cloudflare } from '@cloudflare/vite-plugin'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Vercel serves the site as static files from `dist`. Locally and on Cloudflare
// the Worker in front serves them, so the Cloudflare plugin is only added there.
const onVercel = Boolean((globalThis as { process?: { env?: Record<string, string | undefined> } }).process?.env?.VERCEL)

export default defineConfig({
  plugins: [react(), tailwindcss(), ...(onVercel ? [] : [cloudflare()])],
  server: { port: 5184, strictPort: false },
})
