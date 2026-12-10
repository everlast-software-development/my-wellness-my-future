/*
 * The emails the forms send to the team (server/index.js sends them).
 *
 * Built for email clients, not browsers: a 600px table layout with every
 * style inline (Gmail drops <style> blocks in many cases), web-safe fonts,
 * and no images (the name is set in type: image-heavy mail scores worse
 * with spam filters). Each email also has a plain-text version.
 *
 *   contactMail(fields, lang) → { subject, replyTo, text, html }
 *   joinMail(email, lang)     → { subject, replyTo, text, html }
 */

const BRAND = 'My Wellness My Future'
const SITE = 'mywellnessmyfuture.com'

// the site's palette
const C = {
  page: '#f3ede4', // cream around the card
  card: '#fffdf9',
  ink: '#1f2c40', // navy
  soft: '#5b6474',
  sand: '#9c7c5b',
  line: '#e7dfd3',
  wash: '#f7f2ea', // the message box
  green: '#6f8c5c',
}
const SERIF = "Georgia, 'Times New Roman', serif"
const SANS = "-apple-system, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif"

/* ---------- helpers ---------- */

export const escape = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c])
// one line in a header: no line breaks (they could add headers)
export const oneLine = (s) => String(s).replace(/[\r\n]+/g, ' ')

const language = (lang) => (lang === 'ar' ? 'Arabic' : 'English')

// when it arrived, in UAE time
const received = () =>
  new Date().toLocaleString('en-GB', {
    timeZone: 'Asia/Dubai',
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }) + ' (UAE)'

/** one row of the details table; `href` makes the value a link */
const row = (label, value, href) =>
  value
    ? `<tr>
        <td style="padding:10px 0;border-top:1px solid ${C.line};width:120px;vertical-align:top;font:600 12px/1.5 ${SANS};letter-spacing:.06em;text-transform:uppercase;color:${C.sand}">${escape(label)}</td>
        <td dir="auto" style="padding:10px 0;border-top:1px solid ${C.line};vertical-align:top;font:15px/1.5 ${SANS};color:${C.ink}">${
          href ? `<a href="${escape(href)}" style="color:${C.ink};text-decoration:underline">${escape(value)}</a>` : escape(value)
        }</td>
      </tr>`
    : ''

/** a button that renders in every client (a padded table cell, not CSS) */
const button = (label, href) => `
  <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin:28px 0 4px">
    <tr><td style="border-radius:999px;background:${C.ink}">
      <a href="${escape(href)}" style="display:inline-block;padding:13px 26px;font:600 14px/1 ${SANS};color:#f7f3ec;text-decoration:none;border-radius:999px">${escape(label)}</a>
    </td></tr>
  </table>`

/** the frame every email shares: cream page, card, navy header, footer */
function layout({ preheader, kicker, title, body, footer }) {
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="color-scheme" content="light">
<title>${escape(title)}</title>
</head>
<body style="margin:0;padding:0;background:${C.page}">
<!-- the inbox preview line -->
<div style="display:none;max-height:0;overflow:hidden;opacity:0;color:transparent">${escape(preheader)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:${C.page}">
  <tr><td align="center" style="padding:32px 14px">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:600px;background:${C.card};border:1px solid ${C.line};border-radius:18px;overflow:hidden">
      <tr><td style="background:${C.ink};padding:26px 34px">
        <div style="font:400 22px/1.2 ${SERIF};color:#f4efe8">${BRAND}</div>
        <div style="margin-top:6px;font:600 11px/1.4 ${SANS};letter-spacing:.16em;text-transform:uppercase;color:#cfb497">${escape(kicker)}</div>
      </td></tr>
      <tr><td style="padding:32px 34px 30px">
        <h1 dir="auto" style="margin:0 0 6px;font:400 26px/1.25 ${SERIF};color:${C.ink}">${escape(title)}</h1>
        ${body}
      </td></tr>
      <tr><td style="padding:18px 34px 24px;border-top:1px solid ${C.line};font:12px/1.6 ${SANS};color:${C.soft}">
        ${footer}
      </td></tr>
    </table>
    <div style="padding:16px 0 0;font:11px/1.5 ${SANS};color:${C.soft}">${BRAND} · ${SITE}</div>
  </td></tr>
</table>
</body>
</html>`
}

/* ---------- the contact form ---------- */

export function contactMail(f, lang) {
  const name = `${f.firstName} ${f.lastName}`.trim()
  const topic = f.subject || 'a new message'
  const subject = oneLine(f.subject ? `New message: ${f.subject}` : `New message from ${name}`)
  const when = received()

  const html = layout({
    preheader: `${name} wrote through the website${f.message ? `: ${f.message.slice(0, 90)}` : '.'}`,
    kicker: 'New message from the website',
    title: f.subject || `A message from ${name}`,
    body: `
      <p style="margin:0 0 22px;font:15px/1.6 ${SANS};color:${C.soft}">${escape(name)} sent this through the contact form.</p>
      ${
        f.message
          ? `<div dir="auto" style="margin:0 0 24px;padding:18px 20px;background:${C.wash};border-left:3px solid ${C.green};border-radius:10px;font:15px/1.65 ${SANS};color:${C.ink};white-space:pre-wrap">${escape(f.message)}</div>`
          : `<p style="margin:0 0 24px;font:italic 14px/1.6 ${SANS};color:${C.soft}">No message, just their details.</p>`
      }
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
        ${row('Name', name)}
        ${row('Email', f.email, `mailto:${f.email}`)}
        ${row('Phone', f.phone, `tel:${f.phone.replace(/[^\d+]/g, '')}`)}
        ${row('Subject', f.subject)}
        ${row('Language', language(lang))}
        ${row('Received', when)}
      </table>
      ${button(`Reply to ${f.firstName}`, `mailto:${f.email}?subject=${encodeURIComponent(`Re: ${topic}`)}`)}`,
    footer: `Sent by the contact form on ${SITE}. Replying to this email answers ${escape(name)} directly.`,
  })

  const text = [
    `New message from the website`,
    ``,
    f.subject ? `Subject: ${f.subject}` : null,
    ``,
    f.message || '(no message)',
    ``,
    `Name: ${name}`,
    `Email: ${f.email}`,
    `Phone: ${f.phone}`,
    `Language: ${language(lang)}`,
    `Received: ${when}`,
    ``,
    `Replying to this email answers ${name} directly.`,
  ]
    .filter((l) => l !== null)
    .join('\n')

  return { subject, replyTo: { name: oneLine(name), address: f.email }, text, html }
}

/* ---------- the footer's "join the community" field ---------- */

export function joinMail(email, lang) {
  const when = received()
  const html = layout({
    preheader: `${email} joined from the website.`,
    kicker: 'Community signup',
    title: 'Someone joined the community',
    body: `
      <p style="margin:0 0 22px;font:15px/1.6 ${SANS};color:${C.soft}">A visitor left their email in the website footer to join the community.</p>
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
        ${row('Email', email, `mailto:${email}`)}
        ${row('Language', language(lang))}
        ${row('Received', when)}
      </table>
      ${button('Write to them', `mailto:${email}?subject=${encodeURIComponent(`Welcome to ${BRAND}`)}`)}`,
    footer: `Sent by the join field on ${SITE}. Replying to this email writes to ${escape(email)}.`,
  })

  const text = [`Someone joined the community from the website.`, ``, `Email: ${email}`, `Language: ${language(lang)}`, `Received: ${when}`].join('\n')

  return { subject: 'New community signup', replyTo: email, text, html }
}

/** the sender: the brand's name on the sending address */
export const sender = (address) => (/</.test(address) ? address : { name: BRAND, address })
