'use client'

import { useEffect, useId, useRef, useState } from 'react'
import { CircleCheck, Mail, MapPin, Phone, Plus } from 'lucide-react'
import Navbar from '../../components/Navbar/Navbar.jsx'
import Footer from '../../components/Footer/Footer.jsx'
import Pill from '../../components/ui/Pill.jsx'
import { useFaqContent } from '../../components/Faq/faqContent.js'
import { useContent, useLang, useLocalePath } from '../../i18n/LangProvider.jsx'
import { getConfig, postForm } from '../../site/api.js'
import Turnstile from '../../site/Turnstile.jsx'
import PageHead from '../shared/PageHead.jsx'
import { Title } from '../shared/bits.jsx'
import { useContactContent } from './contactContent.js'
import './Contact.css'

/*
 * Contact Us — the live site's page, re-branded:
 *   head     the shared dark page head (title + breadcrumb)
 *   talk     the invitation + socials | the contact form (sent by email: server/index.js)
 *   reach    location, phone and email cards with real actions
 *   faq      the home page's six questions, as a numbered accordion
 *   closing  a navy panel: photo + "more about us" → About
 * Then the shared footer.
 */

const COPY = {
  en: {
    follow: (name) => `${name} (opens in a new tab)`,
    newTab: '(opens in a new tab)',
  },
  ar: {
    follow: (name) => `${name} (يفتح في علامة تبويب جديدة)`,
    newTab: '(يفتح في علامة تبويب جديدة)',
  },
}

const CARD_ICONS = { location: MapPin, phone: Phone, email: Mail }

/* ---------- the form: validated here, then sent through the mini backend ---------- */

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const PHONE_RE = /^\+?[\d\s().-]+$/

/** the message for one field's value, or '' if it's fine (FORM: the page's form copy) */
function check(FORM, name, value) {
  const v = value.trim()
  const field = FORM.fields.find((f) => f.name === name)
  if (field?.required && !v) return FORM.errors[name]
  if (name === 'email' && v && !EMAIL_RE.test(v)) return FORM.errors.emailFormat
  if (name === 'phone' && v) {
    const digits = v.replace(/\D/g, '').length
    if (!PHONE_RE.test(v) || digits < 7 || digits > 15) return FORM.errors.phoneFormat
  }
  return ''
}

/** every field, empty */
const emptyValues = (FORM) => Object.fromEntries(FORM.fields.map((f) => [f.name, '']))

function ContactForm() {
  const { FORM } = useContactContent()
  const lang = useLang()
  const uid = useId()
  const formRef = useRef(null)
  const doneRef = useRef(null)
  const [values, setValues] = useState(() => emptyValues(FORM))
  const [touched, setTouched] = useState({})
  const [tried, setTried] = useState(false) // a submit was attempted
  const [sent, setSent] = useState(false)
  const [sending, setSending] = useState(false)
  const [failed, setFailed] = useState('') // why it couldn't be sent
  const [trap, setTrap] = useState('') // the hidden field only bots fill in
  // Turnstile: the site key comes from the backend (none → no check)
  const [siteKey, setSiteKey] = useState(null)
  const [token, setToken] = useState('')
  const human = useRef(null)
  useEffect(() => {
    getConfig().then((c) => setSiteKey(c.turnstileSiteKey || null))
  }, [])

  const errors = Object.fromEntries(FORM.fields.map((f) => [f.name, check(FORM, f.name, values[f.name])]))
  const shown = (name) => (touched[name] || tried) && errors[name]
  const anyShown = FORM.fields.some((f) => shown(f.name))

  // the thank-you heading takes the focus, so it's announced
  useEffect(() => {
    if (sent) doneRef.current?.focus()
  }, [sent])

  const onChange = (e) => setValues((v) => ({ ...v, [e.target.name]: e.target.value }))
  const onBlur = (e) => setTouched((t) => ({ ...t, [e.target.name]: true }))

  const onSubmit = async (e) => {
    e.preventDefault()
    if (sending) return
    const bad = FORM.fields.find((f) => errors[f.name])
    if (bad) {
      setTried(true)
      formRef.current?.elements[bad.name]?.focus()
      return
    }
    if (siteKey && !token) return setFailed(FORM.failed.captchaNeeded)
    // the thank-you only once the email has really gone
    setSending(true)
    setFailed('')
    const r = await postForm('/api/contact', { ...values, website: trap, lang, turnstileToken: token })
    setSending(false)
    if (r.ok) return setSent(true)
    // a token works once: ask for a fresh one before the next try
    human.current?.reset()
    if (r.error === 'invalid') setTried(true)
    setFailed(FORM.failed[r.error] || FORM.failed.default)
  }

  const again = () => {
    setValues(emptyValues(FORM))
    setTouched({})
    setTried(false)
    setSent(false)
    setFailed('')
  }

  if (sent) {
    return (
      <div className="ct-form ct-form--done" role="status">
        <span className="ct-done__icon" aria-hidden="true">
          <CircleCheck size={30} strokeWidth={1.5} />
        </span>
        <h3 className="ct-done__title" ref={doneRef} tabIndex={-1}>
          {FORM.success.title}
        </h3>
        <p className="ct-done__text">{FORM.success.text}</p>
        <button type="button" className="leaf-link ct-done__again" onClick={again}>
          {FORM.success.again}
        </button>
      </div>
    )
  }

  return (
    <form ref={formRef} className="ct-form" onSubmit={onSubmit} noValidate aria-labelledby={`${uid}-title`} aria-busy={sending || undefined}>
      {/* not for people: hidden from view and from screen readers; bots fill it in */}
      <div className="ct-trap" aria-hidden="true">
        <label>
          Website
          <input name="website" tabIndex={-1} autoComplete="off" value={trap} onChange={(e) => setTrap(e.target.value)} />
        </label>
      </div>
      <div className="ct-form__head">
        <h3 className="ct-form__title" id={`${uid}-title`}>
          {FORM.title}
        </h3>
        <p className="ct-form__legend" aria-hidden="true">
          <span className="ct-star">*</span> {FORM.required}
        </p>
      </div>

      <div className="ct-form__grid">
        {FORM.fields.map((f) => {
          const id = `${uid}-${f.name}`
          const err = shown(f.name)
          const Control = f.multiline ? 'textarea' : 'input'
          // numbers and addresses always read left to right
          const ltr = f.type === 'email' || f.type === 'tel'
          return (
            <div key={f.name} className={`ct-field${f.wide ? ' ct-field--wide' : ''}${err ? ' is-invalid' : ''}`}>
              <label className="ct-field__label" htmlFor={id}>
                {f.label}
                {f.required && (
                  <span className="ct-star" aria-hidden="true">
                    {' '}
                    *
                  </span>
                )}
              </label>
              <Control
                id={id}
                name={f.name}
                className="ct-field__control"
                value={values[f.name]}
                onChange={onChange}
                onBlur={onBlur}
                placeholder={f.placeholder}
                required={f.required || undefined}
                autoComplete={f.autoComplete}
                inputMode={f.inputMode}
                dir={ltr ? 'ltr' : undefined}
                aria-invalid={err ? 'true' : undefined}
                aria-describedby={err ? `${id}-error` : undefined}
                {...(f.multiline ? { rows: 5 } : { type: f.type || 'text' })}
              />
              {err && (
                <p className="ct-field__error" id={`${id}-error`}>
                  {err}
                </p>
              )}
            </div>
          )
        })}
      </div>

      {siteKey && (
        <div className="ct-form__human">
          <Turnstile
            ref={human}
            siteKey={siteKey}
            lang={lang}
            onToken={(t) => {
              setToken(t)
              // "please complete the check" is answered once it's done (a
              // failed check keeps its message until the next try)
              if (t) setFailed((f) => (f === FORM.failed.captchaNeeded ? '' : f))
            }}
          />
        </div>
      )}

      <div className="ct-form__foot">
        <Pill as="button" type="submit" className="ct-form__send" disabled={sending}>
          {sending ? FORM.sending : FORM.submit}
        </Pill>
        {/* polite summary after a failed submit (the field errors are linked to their inputs) */}
        <p className="ct-form__summary" aria-live="polite">
          {failed || (tried && anyShown ? FORM.summary : '')}
        </p>
      </div>
    </form>
  )
}

/* ---------- sections ---------- */

function Talk() {
  const { INTRO } = useContactContent()
  const T = useContent(COPY.en, COPY.ar)
  return (
    <section className="ct" id="talk" aria-labelledby="ct-title">
      <div className="ct__copy">
        <p className="eyebrow" data-rise>
          {INTRO.eyebrow}
        </p>
        <Title className="ct__title" id="ct-title" text={INTRO.title} data-blur-words />
        <p className="ct__text" data-rise>
          {INTRO.text}
        </p>

        <div className="ct__follow" data-rise>
          <h3 className="ct__follow-title">{INTRO.follow}</h3>
          <ul className="ct__socials">
            {INTRO.socials.map((s) => {
              const Icon = SOCIAL_ICONS[s.label]
              return (
                <li key={s.label}>
                  <a className="ct__social" href={s.href} target="_blank" rel="noreferrer" aria-label={T.follow(s.label)}>
                    {Icon && <Icon />}
                  </a>
                </li>
              )
            })}
          </ul>
        </div>
      </div>

      <div className="ct__form" data-rise>
        <ContactForm />
      </div>
    </section>
  )
}

function Reach() {
  const { REACH } = useContactContent()
  const T = useContent(COPY.en, COPY.ar)
  return (
    <section className="cr" id="reach" aria-labelledby="cr-title">
      <header className="cr__head">
        <p className="eyebrow eyebrow--center" data-rise>
          {REACH.eyebrow}
        </p>
        <Title className="cr__title" id="cr-title" text={REACH.title} />
      </header>

      <ul className="cr__cards" data-rise-stagger>
        {REACH.cards.map((c) => {
          const Icon = CARD_ICONS[c.id]
          return (
            <li key={c.id} className="cr__card">
              <span className="cr__icon" aria-hidden="true">
                <Icon size={22} strokeWidth={1.5} />
              </span>
              <h3 className="cr__card-title">{c.title}</h3>
              <p className="cr__card-text" dir={c.ltr ? 'ltr' : undefined}>
                {c.lines.map((l, i) => (
                  <span key={l}>
                    {i > 0 && <br />}
                    {l}
                  </span>
                ))}
              </p>
              <Pill
                href={c.cta.href}
                variant="ghost"
                className="cr__cta"
                {...(c.cta.external && { target: '_blank', rel: 'noreferrer' })}
              >
                {c.cta.label}
                {c.cta.external && <span className="sr-only"> {T.newTab}</span>}
              </Pill>
            </li>
          )
        })}
      </ul>
    </section>
  )
}

function FaqItem({ q, a, i, open, onToggle }) {
  const id = useId()
  return (
    <li className={`cq__item${open ? ' is-open' : ''}`}>
      <h3 className="cq__q">
        <button type="button" id={`${id}-q`} aria-expanded={open} aria-controls={`${id}-a`} onClick={onToggle}>
          <span className="cq__num" aria-hidden="true">
            {String(i + 1).padStart(2, '0')}
          </span>
          <span className="cq__q-text">{q}</span>
          <span className="cq__toggle" aria-hidden="true">
            <Plus size={18} strokeWidth={1.6} />
          </span>
        </button>
      </h3>
      <div className="cq__a" id={`${id}-a`} role="region" aria-labelledby={`${id}-q`} inert={!open}>
        <div className="cq__a-inner">
          <p>{a}</p>
        </div>
      </div>
    </li>
  )
}

function Faq() {
  const { FAQ } = useContactContent()
  const { FAQS } = useFaqContent()
  const [open, setOpen] = useState(0)
  return (
    <section className="cq" id="faq" aria-labelledby="cq-title">
      <header className="cq__head">
        <p className="eyebrow" data-rise>
          {FAQ.eyebrow}
        </p>
        <Title className="cq__title" id="cq-title" text={FAQ.title} data-blur-words />
      </header>

      <ol className="cq__list" data-rise>
        {FAQS.map((f, i) => (
          <FaqItem key={f.q} {...f} i={i} open={open === i} onToggle={() => setOpen(open === i ? -1 : i)} />
        ))}
      </ol>
    </section>
  )
}

function Closing() {
  const { CLOSING } = useContactContent()
  return (
    <section className="cc" id="more" aria-labelledby="cc-title">
      <div className="cc__photo" data-rise>
        <img src={CLOSING.image} alt={CLOSING.alt} width="1800" height="1200" loading="lazy" decoding="async" />
      </div>
      <div className="cc__body" data-rise>
        <Title className="cc__title" id="cc-title" text={CLOSING.title} />
        <Pill href={CLOSING.cta.href} variant="light" className="cc__cta">
          {CLOSING.cta.label}
        </Pill>
      </div>
    </section>
  )
}

function ContactPage() {
  const { PAGE_HEAD } = useContactContent()
  const to = useLocalePath()

  return (
    <div className="app subpage contact-page" data-ready="true">
      <Navbar page="contact" />

      <main>
        <PageHead title={PAGE_HEAD.title} crumbs={PAGE_HEAD.crumbs} />
        <Talk />
        <Reach />
        <Faq />
        <Closing />
      </main>

      <Footer base={to('/')} />
    </div>
  )
}

/* ---------- brand icons (lucide has no TikTok / Snapchat; same as the footer's) ---------- */

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.3" cy="6.7" r="0.6" fill="currentColor" stroke="none" />
    </svg>
  )
}

function TikTokIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M14 3v11.5a3.5 3.5 0 1 1-3.5-3.5" />
      <path d="M14 3c.4 2.7 2.4 4.6 5 4.8" />
    </svg>
  )
}

function SnapchatIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 3c-2.9 0-5 2.2-5 5.2v2.2c-.6-.2-1.3 0-1.4.5-.1.5.6.9 1.3 1.1-.5 1.5-1.8 2.8-3.5 3.3.2.6 1.1.9 2.1 1 .1.5.2.9.6 1 .6.1 1.3-.3 2.2.1.9.4 1.7 1.6 3.7 1.6s2.8-1.2 3.7-1.6c.9-.4 1.6 0 2.2-.1.4-.1.5-.5.6-1 1-.1 1.9-.4 2.1-1-1.7-.5-3-1.8-3.5-3.3.7-.2 1.4-.6 1.3-1.1-.1-.5-.8-.7-1.4-.5V8.2C17 5.2 14.9 3 12 3z" />
    </svg>
  )
}

const SOCIAL_ICONS = { Instagram: InstagramIcon, TikTok: TikTokIcon, Snapchat: SnapchatIcon }

export default ContactPage
