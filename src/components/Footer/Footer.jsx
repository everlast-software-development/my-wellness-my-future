'use client'

import { Fragment, useEffect, useMemo, useRef, useState } from 'react'
import Pill, { PillArrow } from '../ui/Pill.jsx'
import { useContent, useLang, useLocalePath } from '../../i18n/LangProvider.jsx'
import { postForm } from '../../site/api.js'
import { useFooterContent } from './footerContent.js'
import { botany, startMeadow } from './meadow.js'
import './Footer.css'

/*
 * Footer: "meadow rise".
 *   hero:  the cream page flows into a painted sky; rolling hills rise out
 *          of a morning fog (./meadow.js) under the headline + a pill
 *   body:  the nearest hill darkens into navy ground: wildflower line
 *          drawings behind the brand, the email field, the link
 *          columns and the socials, then a rule + copyright + legal
 * Everything reveals once, when the footer is reached (class .is-in).
 * Carries id="contact", so every "Contact us" button lands here.
 */

// heading: "*…*" = the italic serif accent; "\n" = line break
const COPY = {
  en: {
    heading: 'Your wellness starts with a step\nand lasts a *lifetime*',
    sub: 'Science, care and inspiration for a healthier, happier and more balanced tomorrow.',
    tagline: 'Join a growing community taking charge of their physical, emotional and mental wellness.',
    join: 'Join the community',
    brand: 'My Wellness My Future',
    toTop: 'My Wellness My Future, back to top',
    nav: 'Footer',
    explore: 'Explore',
    wellness: 'Wellness',
    visit: 'Visit us',
    follow: 'Follow',
    poweredBy: 'Powered by',
    everlast: 'Everlast Wellness',
    terms: 'Terms of use',
    privacy: 'Privacy policy',
    email: 'Email address',
    placeholder: 'Enter your email',
    send: 'Join',
    sent: 'Sent',
    incomplete: 'That address looks incomplete.',
    empty: 'Add your email to join.',
    joined: 'Thank you, you’re on the list.',
    tooMany: 'Too many tries. Please wait a few minutes.',
    failed: 'Sorry, that didn’t go through. Please try again.',
  },
  ar: {
    heading: 'صحتك تبدأ بخطوة\nوتدوم *مدى الحياة*',
    sub: 'العلم والرعاية والإلهام من أجل غدٍ أكثر صحة وسعادة وتوازنًا.',
    tagline: 'انضم إلى مجتمع متنامٍ يأخذ بزمام عافيته الجسدية والعاطفية والذهنية.',
    join: 'انضم إلى المجتمع',
    brand: 'صحتي مستقبلي',
    toTop: 'صحتي مستقبلي، العودة إلى الأعلى',
    nav: 'روابط أسفل الصفحة',
    explore: 'استكشف',
    wellness: 'العافية',
    visit: 'زورونا',
    follow: 'تابعنا',
    poweredBy: 'بدعم من',
    everlast: 'إيفرلاست ويلنس',
    terms: 'شروط الاستخدام',
    privacy: 'سياسة الخصوصية',
    email: 'البريد الإلكتروني',
    placeholder: 'أدخل بريدك الإلكتروني',
    send: 'انضم',
    sent: 'تم الإرسال',
    incomplete: 'يبدو أن هذا العنوان غير مكتمل.',
    empty: 'أضف بريدك الإلكتروني للانضمام.',
    joined: 'شكرًا لك، تمت إضافتك إلى القائمة.',
    tooMany: 'محاولات كثيرة. يُرجى الانتظار بضع دقائق.',
    failed: 'عذرًا، لم يكتمل الإرسال. يُرجى المحاولة مجددًا.',
  },
}

const SOCIAL_ICONS = { Instagram: InstagramIcon, TikTok: TikTokIcon, Snapchat: SnapchatIcon }

function parseHeading(src) {
  return src.split('\n').map((line) => {
    const words = []
    line.split('*').forEach((seg, k) => {
      for (const w of seg.split(/\s+/)) if (w) words.push({ text: w, accent: k % 2 === 1 })
    })
    return words
  })
}

const isEmail = (v) => /^[^\s@]+@[^\s@.]+(\.[^\s@.]+)*\.[a-z]{2,}$/i.test(v.trim())

// reveal delay (ms) for one element
const d = (ms) => ({ '--d': ms })

// `base`: on other pages ("/"), in-page links like #faq point back home
// (the home page in this page's language: "/ar/" on Arabic pages)
function Footer({ base = '' }) {
  const T = useContent(COPY.en, COPY.ar)
  const { JOIN_URL, EXPLORE, MORE_LINKS, CATEGORIES, CONTACT, SOCIALS } = useFooterContent()
  const home = useLocalePath()(base)
  const to = (href) => (href.startsWith('#') ? `${home}${href}` : href)

  const rootRef = useRef(null)
  const heroRef = useRef(null)
  const sceneRef = useRef(null)
  const canvasRef = useRef(null)
  const [inView, setInView] = useState(false)

  useEffect(
    () =>
      startMeadow({
        root: rootRef.current,
        hero: heroRef.current,
        scene: sceneRef.current,
        canvas: canvasRef.current,
        onReveal: () => setInView(true),
      }),
    [],
  )

  const lines = useMemo(() => parseHeading(T.heading), [T.heading])
  const flowers = useMemo(() => botany(3, 9), [])
  let wordIndex = 0
  const year = new Date().getFullYear()

  return (
    <footer ref={rootRef} className={`footer${inView ? ' is-in' : ''}`} id="contact">
      <div ref={sceneRef} className="footer__scene" aria-hidden="true">
        <canvas ref={canvasRef} />
      </div>

      <div ref={heroRef} className="footer__hero">
        <h2 className="footer__title">
          {lines.map((words, li) => (
            <span className="footer__line" key={li}>
              {words.map((w, wi) => (
                <Fragment key={wi}>
                  {wi > 0 ? ' ' : null}
                  <span className={`footer__word${w.accent ? ' footer__word--accent' : ''}`}>
                    <span className="footer__word-in" style={d((w.accent ? 900 : 520) + wordIndex++ * 75)}>
                      {w.text}
                    </span>
                  </span>
                </Fragment>
              ))}
            </span>
          ))}
        </h2>
        <p className="footer__sub footer__rise" style={d(1150)}>
          {T.sub}
        </p>
        <div className="footer__cta footer__rise" style={d(1300)}>
          <Pill href={JOIN_URL} target="_blank" rel="noreferrer">
            {T.join}
          </Pill>
        </div>
      </div>

      <div className="footer__body">
        <svg className="footer__botany" viewBox="0 0 1200 420" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
          {flowers.map((f, i) => (
            <g key={i}>
              <path className="footer__draw" d={f.stem} pathLength={1} style={d(1400 + f.order * 900)} />
              {f.parts.map((p, j) => (
                <path key={j} className="footer__draw" d={p} pathLength={1} style={d(2100 + f.order * 900 + j * 90)} />
              ))}
            </g>
          ))}
        </svg>

        <div className="footer__wrap">
          <div className="footer__grid">
            <div className="footer__brand">
              <a
                href={home || '#home'}
                className="footer__logo footer__rise"
                style={d(1250)}
                aria-label={T.toTop}
              >
                <img src="/brand/logo.svg" alt="" width="44" height="44" />
                <span>{T.brand}</span>
              </a>
              <p className="footer__tag footer__rise" style={d(1380)}>
                {T.tagline}
              </p>
              <JoinForm T={T} />
            </div>

            <nav className="footer__cols" aria-label={T.nav}>
              <div className="footer__col">
                <h3 className="footer__rise" style={d(1300)}>{T.explore}</h3>
                <ul>
                  {[...EXPLORE, ...MORE_LINKS].map((l, i) => (
                    <li key={l.label} className="footer__rise" style={d(1380 + i * 55)}>
                      <a className="leaf-link" href={to(l.href)}>
                        {l.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="footer__col">
                <h3 className="footer__rise" style={d(1390)}>{T.wellness}</h3>
                <ul>
                  {CATEGORIES.map((c, i) => (
                    <li key={c.label} className="footer__rise" style={d(1470 + i * 45)}>
                      <a className="leaf-link" href={c.href}>
                        {c.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="footer__col">
                <h3 className="footer__rise" style={d(1480)}>{T.visit}</h3>
                <ul>
                  <li className="footer__rise" style={d(1560)}>
                    <a className="leaf-link" href={CONTACT.mapUrl} target="_blank" rel="noreferrer">
                      <address>
                        {CONTACT.address[0]}
                        <br />
                        {CONTACT.address[1]}
                      </address>
                    </a>
                  </li>
                  <li className="footer__rise" style={d(1615)}>
                    <a className="leaf-link" href={CONTACT.phoneHref}>
                      <bdi>{CONTACT.phone}</bdi>
                    </a>
                  </li>
                  <li className="footer__rise" style={d(1670)}>
                    <a className="leaf-link" href={`mailto:${CONTACT.email}`}>
                      {CONTACT.email}
                    </a>
                  </li>
                </ul>
              </div>

              <div className="footer__col">
                <h3 className="footer__rise" style={d(1570)}>{T.follow}</h3>
                <ul className="footer__socials">
                  {SOCIALS.map((s, i) => {
                    const Icon = SOCIAL_ICONS[s.label]
                    return (
                      <li key={s.label} className="footer__rise" style={d(1670 + i * 60)}>
                        <a className="footer__icon" href={s.href} target="_blank" rel="noreferrer" aria-label={s.label}>
                          <Icon />
                        </a>
                      </li>
                    )
                  })}
                </ul>
              </div>
            </nav>
          </div>

          <div className="footer__spacer" />

          <div className="footer__bottom">
            <span className="footer__rule" aria-hidden="true" />
            <p className="footer__rise" style={d(1700)}>
              © {year} {T.brand} · {T.poweredBy}{' '}
              <a className="leaf-link footer__credit" href="https://everlastwellness.com/" target="_blank" rel="noreferrer">
                {T.everlast}
              </a>
            </p>
            <ul className="footer__legal footer__rise" style={d(1800)}>
              <li>
                <a className="leaf-link" href="#">
                  {T.terms}
                </a>
              </li>
              <li>
                <a className="leaf-link" href="#">
                  {T.privacy}
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  )
}

/*
 * Email field: a valid address is sent to the team through the mini backend
 * (server/index.js). States: idle → sending → done, or error (shakes, says
 * why: a bad address, or it couldn't be sent).
 */
function JoinForm({ T }) {
  const lang = useLang()
  const [email, setEmail] = useState('')
  const [trap, setTrap] = useState('') // the hidden field only bots fill in
  const [state, setState] = useState('idle')
  const [message, setMessage] = useState('')

  // shake and say why (re-triggers the shake on a repeat mistake)
  const fail = (msg) => {
    setState('idle')
    requestAnimationFrame(() => {
      setState('error')
      setMessage(msg)
    })
  }

  const submit = async (e) => {
    e.preventDefault()
    if (state === 'sending' || state === 'done') return
    if (!isEmail(email)) return fail(email.trim() ? T.incomplete : T.empty)
    setState('sending')
    setMessage('')
    const r = await postForm('/api/join', { email: email.trim(), website: trap, lang })
    if (!r.ok) return fail(r.error === 'too_many' ? T.tooMany : r.error === 'invalid' ? T.incomplete : T.failed)
    setState('done')
    setMessage(T.joined)
  }

  return (
    <form className="footer__form footer__rise" style={d(1500)} data-state={state} onSubmit={submit} noValidate>
      <label className="sr-only" htmlFor="footer-email">
        {T.email}
      </label>
      {/* not for people: hidden from view and from screen readers; bots fill it in */}
      <input className="sr-only" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" value={trap} onChange={(e) => setTrap(e.target.value)} />
      <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
        <rect x="3.5" y="5.5" width="17" height="13" rx="2.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <path d="M4.5 7.5l7.5 5.5 7.5-5.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
      </svg>
      <input
        id="footer-email"
        className="footer__input"
        type="email"
        inputMode="email"
        autoComplete="email"
        placeholder={T.placeholder}
        value={email}
        disabled={state === 'sending' || state === 'done'}
        aria-invalid={state === 'error'}
        aria-describedby="footer-email-msg"
        onChange={(e) => {
          setEmail(e.target.value)
          if (state === 'error') {
            setState('idle')
            setMessage('')
          }
        }}
      />
      <button className="footer__send" type="submit" aria-label={state === 'done' ? T.sent : T.send}>
        <PillArrow className="pill__a1" />
        <PillArrow className="pill__a2" />
        <svg className="footer__spin" viewBox="0 0 16 16" width="13" height="13" aria-hidden="true">
          <path d="M8 2.2a5.8 5.8 0 1 1-5.6 4.3" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
        <svg className="footer__check" viewBox="0 0 16 16" width="13" height="13" aria-hidden="true">
          <path
            d="M3.5 8.4l3 3 6-6.6"
            pathLength={1}
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>
      <p id="footer-email-msg" className="footer__msg" data-show={message ? 'true' : 'false'} aria-live="polite">
        {message}
      </p>
    </form>
  )
}

/* ---------- brand icons (lucide has no TikTok / Snapchat) ---------- */

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.3" cy="6.7" r="0.6" fill="currentColor" stroke="none" />
    </svg>
  )
}

function TikTokIcon() {
  return (
    <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M14 3v11.5a3.5 3.5 0 1 1-3.5-3.5" />
      <path d="M14 3c.4 2.7 2.4 4.6 5 4.8" />
    </svg>
  )
}

function SnapchatIcon() {
  return (
    <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 3c-2.9 0-5 2.2-5 5.2v2.2c-.6-.2-1.3 0-1.4.5-.1.5.6.9 1.3 1.1-.5 1.5-1.8 2.8-3.5 3.3.2.6 1.1.9 2.1 1 .1.5.2.9.6 1 .6.1 1.3-.3 2.2.1.9.4 1.7 1.6 3.7 1.6s2.8-1.2 3.7-1.6c.9-.4 1.6 0 2.2-.1.4-.1.5-.5.6-1 1-.1 1.9-.4 2.1-1-1.7-.5-3-1.8-3.5-3.3.7-.2 1.4-.6 1.3-1.1-.1-.5-.8-.7-1.4-.5V8.2C17 5.2 14.9 3 12 3z" />
    </svg>
  )
}

export default Footer
