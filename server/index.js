/*
 * The site's mini backend: the two forms are sent here and passed on by
 * email (nodemailer, over the SMTP account in .env).
 *
 *   POST /api/contact   the Contact page form → an email to MAIL_TO,
 *                       "reply" goes straight to the visitor
 *   POST /api/join      the footer's email field → a signup email to MAIL_TO
 *   GET  /api/config    what the page needs to know: the Turnstile site key
 *   GET  /api/health    "ok" (for checking it's up)
 *
 * Every field is checked again here (the page checks too, but anything can
 * post to an API). Spam guards: Cloudflare Turnstile on the contact form
 * (when its keys are set), a hidden "website" field people never see (bots
 * fill it in: we answer "sent" and drop it), a size cap on requests, and a
 * few sends per visitor per window.
 *
 * Settings: server/.env (see .env.example). In production (Railway) the
 * same names are set as the service's variables instead.
 * Run: npm --prefix server start   (or "npm run api" from the project root)
 */

import { createServer } from 'node:http'
import nodemailer from 'nodemailer'

// server/.env, if there is one (production passes real variables instead)
try {
  process.loadEnvFile(new URL('.env', import.meta.url))
} catch {
  /* no .env file: use the environment as is */
}

// a setting, without stray quotes around it (straight or "smart" quotes
// pasted from a document would otherwise become part of the value)
const env = (name, fallback = '') =>
  (process.env[name] ?? '')
    .trim()
    .replace(/^["'“”‘’]+|["'“”‘’]+$/g, '')
    .trim() || fallback

const PORT = Number(env('API_PORT', '3001'))
const MAIL_TO = env('MAIL_TO')
const MAIL_FROM = env('MAIL_FROM', env('SMTP_USER'))
// other sites allowed to post here (comma-separated). Not needed in
// production, where the site and the API share one address; for local
// development the Next dev server runs on another port.
const ALLOWED_ORIGINS = env('ALLOWED_ORIGINS', 'http://localhost:3000')
  .split(',')
  .map((s) => s.trim())
  .filter(Boolean)

// Cloudflare Turnstile ("are you human?") on the contact form. The site key
// is public (the page gets it from /api/config); the secret stays here.
const TURNSTILE_SITE_KEY = env('CLOUDFLARE_TURNSTILE_SITE_KEY')
const TURNSTILE_SECRET = env('CLOUDFLARE_TURNSTILE_SECRET_KEY')
if (Boolean(TURNSTILE_SITE_KEY) !== Boolean(TURNSTILE_SECRET)) {
  console.warn('[api] Turnstile needs both CLOUDFLARE_TURNSTILE_SITE_KEY and CLOUDFLARE_TURNSTILE_SECRET_KEY: it is off until both are set.')
}
const TURNSTILE = Boolean(TURNSTILE_SITE_KEY && TURNSTILE_SECRET)

const missing = ['SMTP_HOST', 'SMTP_USER', 'SMTP_PASS', 'MAIL_TO'].filter((k) => !env(k))
if (missing.length) {
  console.warn(`[api] missing in server/.env: ${missing.join(', ')}. The forms will answer with an error until they are set.`)
}

const transport = missing.length
  ? null
  : nodemailer.createTransport({
      host: env('SMTP_HOST'),
      port: Number(env('SMTP_PORT', '587')),
      // true for port 465 (SSL from the start); false for 587 (STARTTLS)
      secure: env('SMTP_SECURE', env('SMTP_PORT') === '465' ? 'true' : 'false') === 'true',
      auth: { user: env('SMTP_USER'), pass: env('SMTP_PASS') },
    })

/* ---------------- checks ---------------- */

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const PHONE_RE = /^\+?[\d\s().-]+$/

const text = (v, max) => (typeof v === 'string' ? v.trim().slice(0, max) : '')

function contactFields(body) {
  const f = {
    firstName: text(body.firstName, 80),
    lastName: text(body.lastName, 80),
    email: text(body.email, 200),
    phone: text(body.phone, 40),
    subject: text(body.subject, 200),
    message: text(body.message, 5000),
  }
  const bad = []
  if (!f.firstName) bad.push('firstName')
  if (!f.lastName) bad.push('lastName')
  if (!EMAIL_RE.test(f.email)) bad.push('email')
  const digits = f.phone.replace(/\D/g, '').length
  if (!PHONE_RE.test(f.phone) || digits < 7 || digits > 15) bad.push('phone')
  return { f, bad }
}

/* ---------------- Turnstile ---------------- */

/** asks Cloudflare whether the widget's token is genuine (each token works once) */
async function humanCheck(token, ip) {
  if (!token) return false
  try {
    const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      body: new URLSearchParams({ secret: TURNSTILE_SECRET, response: token, ...(ip ? { remoteip: ip } : {}) }),
      signal: AbortSignal.timeout(8000),
    })
    const r = await res.json()
    if (!r.success) console.warn('[api] turnstile refused:', (r['error-codes'] || []).join(', ') || 'no reason given')
    return r.success === true
  } catch (e) {
    console.error('[api] turnstile check failed:', e.message)
    return false
  }
}

/* ---------------- emails ---------------- */

const escape = (s) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c])
// one line in a header: no line breaks (they could add headers)
const oneLine = (s) => s.replace(/[\r\n]+/g, ' ')

function table(rows) {
  const tr = rows
    .filter(([, v]) => v)
    .map(
      ([k, v]) =>
        `<tr><td style="padding:6px 16px 6px 0;color:#6b6f76;vertical-align:top;white-space:nowrap">${escape(k)}</td>` +
        `<td style="padding:6px 0;color:#1f2c40;white-space:pre-wrap">${escape(v)}</td></tr>`,
    )
    .join('')
  return `<table style="font:15px/1.5 system-ui,sans-serif;border-collapse:collapse">${tr}</table>`
}

const plain = (rows) =>
  rows
    .filter(([, v]) => v)
    .map(([k, v]) => `${k}: ${v}`)
    .join('\n')

function contactMail(f, lang) {
  const rows = [
    ['Name', `${f.firstName} ${f.lastName}`],
    ['Email', f.email],
    ['Phone', f.phone],
    ['Subject', f.subject],
    ['Message', f.message],
    ['Page language', lang === 'ar' ? 'Arabic' : 'English'],
  ]
  return {
    subject: oneLine(`Website contact: ${f.subject || `${f.firstName} ${f.lastName}`}`),
    replyTo: { name: oneLine(`${f.firstName} ${f.lastName}`), address: f.email },
    text: plain(rows),
    html: `<p style="font:15px system-ui,sans-serif;color:#1f2c40">A new message from the website's contact form:</p>${table(rows)}`,
  }
}

function joinMail(email, lang) {
  const rows = [
    ['Email', email],
    ['Page language', lang === 'ar' ? 'Arabic' : 'English'],
  ]
  return {
    subject: 'New community signup',
    replyTo: email,
    text: `Someone joined from the website footer.\n\n${plain(rows)}`,
    html: `<p style="font:15px system-ui,sans-serif;color:#1f2c40">Someone joined from the website footer:</p>${table(rows)}`,
  }
}

/* ---------------- a few sends per visitor ---------------- */

const WINDOW = 10 * 60 * 1000 // 10 minutes
const LIMIT = 5
const hits = new Map() // ip → send times

function tooMany(ip) {
  const now = Date.now()
  const recent = (hits.get(ip) || []).filter((t) => now - t < WINDOW)
  recent.push(now)
  hits.set(ip, recent)
  return recent.length > LIMIT
}
// forget old visitors now and then
setInterval(() => {
  const now = Date.now()
  for (const [ip, times] of hits) if (times.every((t) => now - t >= WINDOW)) hits.delete(ip)
}, WINDOW).unref()

/* ---------------- http ---------------- */

const MAX_BODY = 20 * 1024

function readJson(req) {
  return new Promise((resolve, reject) => {
    let size = 0
    let over = false
    const chunks = []
    req.on('data', (c) => {
      if (over) return // too large: let the rest drain, keep nothing
      size += c.length
      if (size > MAX_BODY) {
        over = true
        chunks.length = 0
        // answered now; the connection closes after the reply (see send)
        reject(Object.assign(new Error('too large'), { status: 413 }))
      } else chunks.push(c)
    })
    req.on('end', () => {
      if (over) return
      try {
        const v = JSON.parse(Buffer.concat(chunks).toString('utf8') || '{}')
        resolve(v && typeof v === 'object' ? v : {})
      } catch {
        reject(Object.assign(new Error('bad json'), { status: 400 }))
      }
    })
    req.on('error', reject)
  })
}

function send(res, status, body, headers = {}) {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', ...headers })
  res.end(JSON.stringify(body))
}

const server = createServer(async (req, res) => {
  const url = new URL(req.url, 'http://localhost')
  const origin = req.headers.origin
  const cors = origin && ALLOWED_ORIGINS.includes(origin) ? { 'Access-Control-Allow-Origin': origin, Vary: 'Origin' } : {}

  if (req.method === 'OPTIONS') {
    res.writeHead(204, { ...cors, 'Access-Control-Allow-Methods': 'POST', 'Access-Control-Allow-Headers': 'Content-Type', 'Access-Control-Max-Age': '86400' })
    return res.end()
  }
  if (req.method === 'GET' && url.pathname === '/api/health') return send(res, 200, { ok: true, mail: Boolean(transport), turnstile: TURNSTILE }, cors)
  if (req.method === 'GET' && url.pathname === '/api/config') return send(res, 200, { turnstileSiteKey: TURNSTILE ? TURNSTILE_SITE_KEY : null }, cors)

  const route = { '/api/contact': 'contact', '/api/join': 'join' }[url.pathname]
  if (!route) return send(res, 404, { ok: false, error: 'not_found' }, cors)
  if (req.method !== 'POST') return send(res, 405, { ok: false, error: 'method' }, { ...cors, Allow: 'POST' })

  let body
  try {
    body = await readJson(req)
  } catch (e) {
    const status = e.status || 400
    return send(res, status, { ok: false, error: status === 413 ? 'too_large' : 'bad_request' }, { ...cors, Connection: 'close' })
  }

  // a bot filled in the hidden field: say "sent", send nothing
  if (text(body.website, 200)) return send(res, 200, { ok: true }, cors)

  // the visitor's address: the first hop in X-Forwarded-For (set by Caddy)
  const ip = String(req.headers['x-forwarded-for'] || req.socket.remoteAddress || '').split(',')[0].trim()

  const lang = body.lang === 'ar' ? 'ar' : 'en'
  let mail
  if (route === 'contact') {
    const { f, bad } = contactFields(body)
    if (bad.length) return send(res, 422, { ok: false, error: 'invalid', fields: bad }, cors)
    if (TURNSTILE && !(await humanCheck(text(body.turnstileToken, 2048), ip))) return send(res, 403, { ok: false, error: 'captcha' }, cors)
    mail = contactMail(f, lang)
  } else {
    const email = text(body.email, 200)
    if (!EMAIL_RE.test(email)) return send(res, 422, { ok: false, error: 'invalid', fields: ['email'] }, cors)
    mail = joinMail(email, lang)
  }

  if (tooMany(ip)) return send(res, 429, { ok: false, error: 'too_many' }, cors)

  if (!transport) return send(res, 503, { ok: false, error: 'not_configured' }, cors)
  try {
    await transport.sendMail({ from: MAIL_FROM, to: MAIL_TO, ...mail })
    console.log(`[api] ${route} sent (${lang})`)
    return send(res, 200, { ok: true }, cors)
  } catch (e) {
    console.error(`[api] ${route} failed:`, e.message)
    return send(res, 502, { ok: false, error: 'send_failed' }, cors)
  }
})

server.listen(PORT, () =>
  console.log(`[api] listening on :${PORT}${transport ? '' : ' (mail not configured)'}${TURNSTILE ? ', turnstile on' : ', turnstile off'}`),
)
