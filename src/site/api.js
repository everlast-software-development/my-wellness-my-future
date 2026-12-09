/*
 * Posts a form to the mini backend (server/index.js).
 *
 * In production the site and the API share one address (Caddy forwards
 * /api/* to it), so the base is empty. For local development, where the
 * API runs on its own port, set NEXT_PUBLIC_API_URL=http://localhost:3001
 * in .env.local at the project root.
 *
 * → { ok: true } or { ok: false, error } where error is one of
 *   invalid · too_many · not_configured · send_failed · network
 */

const BASE = process.env.NEXT_PUBLIC_API_URL || ''

export async function postForm(path, data) {
  try {
    const res = await fetch(`${BASE}${path}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    })
    const body = await res.json().catch(() => ({}))
    if (res.ok && body.ok) return { ok: true }
    return { ok: false, error: body.error || 'send_failed', fields: body.fields }
  } catch {
    return { ok: false, error: 'network' }
  }
}
