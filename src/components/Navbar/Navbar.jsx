import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { ArrowRight, Menu, X } from 'lucide-react'
import { isAr, pick, setLang } from '../../i18n/lang.js'
import './Navbar.css'

const T = pick(
  {
    brand: 'My Wellness My Future',
    home: 'My Wellness My Future, home',
    links: ['Home', 'About', 'Services', 'Wellness', 'Events', 'Blog', 'Stories', 'Membership', 'FAQs', 'Contact'],
    main: 'Main',
    join: 'Join us',
    open: 'Open menu',
    close: 'Close menu',
    lang: 'عربي',
    langLabel: 'اقرأ الموقع بالعربية',
  },
  {
    brand: 'صحتي مستقبلي',
    home: 'صحتي مستقبلي، الرئيسية',
    links: ['الرئيسية', 'من نحن', 'الخدمات', 'العافية', 'الفعاليات', 'المدونة', 'قصص', 'العضوية', 'الأسئلة الشائعة', 'تواصل معنا'],
    main: 'القائمة الرئيسية',
    join: 'انضم إلينا',
    open: 'افتح القائمة',
    close: 'أغلق القائمة',
    lang: 'EN',
    langLabel: 'Read the site in English',
  },
)

const LINKS = [
  { href: '#home' },
  { href: '/about.html' }, // its own page
  { href: '/programs.html' }, // Programs & Services page
  { href: '/categories.html' }, // Wellness Categories page
  { href: '/events.html' },
  { href: '/blog.html' },
  { href: '#testimonials' },
  { href: '#membership' },
  { href: '#faq' },
  { href: '/contact.html' },
].map((l, i) => ({ ...l, label: T.links[i] }))

// the footer counts as the last link's neighbour: no link is active there
const TRACKED = [...LINKS.map((l) => l.href).filter((h) => h.startsWith('#')), '#contact']
const ALIAS = {}
// the inner pages: their own link is the current one
const PAGES = {
  about: '/about.html',
  programs: '/programs.html',
  categories: '/categories.html',
  events: '/events.html',
  blog: '/blog.html',
  contact: '/contact.html',
}

/*
 * Fixed navbar, editorial style.
 *  - Left: logo + the name in serif. Right: plain text links,
 *    a hairline divider and a round arrow button (join).
 *  - Transparent over the hero; once you scroll it gains a glass bar.
 *  - A thin underline slides under the link of the section you're in. The
 *    section that's "current" is the last one crossing the middle of the
 *    screen — with the stacked transitions, that's the one on top.
 * The entrance animation is part of the hero intro (motion/hero.js).
 */
// `sectionsReady`: the sections below the hero mount progressively (App.jsx),
// so the scroll tracker is set up again once they are all in the page.
// `page`: 'home' (one long page, links scroll to its sections), or an inner
// page — 'about' | 'programs' | 'categories' | 'events' | 'blog' | 'contact' (links to the home page's sections lead back
// home; that page's own link is current)
function Navbar({ sectionsReady = true, page = 'home' }) {
  const home = page === 'home'
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(home ? '#home' : PAGES[page])
  const [scrolled, setScrolled] = useState(false)
  const linksRef = useRef(null)
  const pillRef = useRef(null)

  // glass bar after a little scroll (rAF-throttled)
  useEffect(() => {
    let frame = 0
    const onScroll = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => setScrolled(window.scrollY > 40))
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  // which section is current
  useEffect(() => {
    if (!home) return
    const sections = TRACKED.map((id) => document.querySelector(id)).filter(Boolean)
    const inView = new Set()
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => (e.isIntersecting ? inView.add(e.target) : inView.delete(e.target)))
        const current = sections.filter((s) => inView.has(s)).pop()
        if (current) setActive(ALIAS[`#${current.id}`] || `#${current.id}`)
      },
      { rootMargin: '-50% 0px -50% 0px' },
    )
    sections.forEach((s) => io.observe(s))
    return () => io.disconnect()
  }, [sectionsReady, home])

  // slide the underline under the active link
  const activeRef = useRef(active)
  const placePill = () => {
    const pill = pillRef.current
    const link = linksRef.current?.querySelector(`[href="${activeRef.current}"]`)
    if (!pill) return
    if (!link) {
      pill.style.opacity = '0'
      return
    }
    pill.style.opacity = '1'
    pill.style.width = `${link.offsetWidth}px`
    pill.style.transform = `translateX(${link.offsetLeft}px)`
  }

  // first placement + resizes + font swaps: ResizeObserver reports right
  // after the browser's own layout, so measuring there is free (measuring
  // during mount forced a full-page layout in the middle of the intro)
  useEffect(() => {
    const ro = new ResizeObserver(() => placePill())
    linksRef.current && ro.observe(linksRef.current)
    return () => ro.disconnect()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // later section changes
  const firstPlace = useRef(true)
  useLayoutEffect(() => {
    activeRef.current = active
    if (firstPlace.current) {
      firstPlace.current = false
      return
    }
    placePill()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active])

  return (
    <header className={`nav${open ? ' nav--open' : ''}${scrolled ? ' nav--scrolled' : ''}`}>
      <a href={home ? '#home' : '/'} className="nav__brand" aria-label={T.home}>
        {/* drawn as a mask so it takes the menu's colour (cream / navy) */}
        <span className="nav__logo" aria-hidden="true" />
        <span className="nav__name">{T.brand}</span>
      </a>

      <nav className="nav__links" aria-label={T.main} ref={linksRef}>
        <span className="nav__pill" ref={pillRef} aria-hidden="true" />
        {LINKS.map((link) => (
          <a
            key={link.href}
            href={home || !link.href.startsWith('#') ? link.href : `/${link.href === '#home' ? '' : link.href}`}
            className="nav__link leaf-link"
            aria-current={link.href === active ? 'true' : undefined}
            onClick={() => setOpen(false)}
          >
            {link.label}
          </a>
        ))}
      </nav>

      {/* the other language: the page reloads in it (i18n/lang.js) */}
      <button
        type="button"
        className="nav__lang"
        lang={isAr ? 'en' : 'ar'}
        aria-label={T.langLabel}
        title={T.langLabel}
        onClick={() => setLang(isAr ? 'en' : 'ar')}
      >
        {T.lang}
      </button>

      <span className="nav__divider" aria-hidden="true" />

      <a href="#contact" className="nav__cta" aria-label={T.join} title={T.join} data-magnetic>
        <ArrowRight size={18} strokeWidth={1.5} aria-hidden="true" />
      </a>

      <button
        type="button"
        className="nav__toggle"
        aria-label={open ? T.close : T.open}
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        {open ? <X size={20} strokeWidth={1.5} /> : <Menu size={20} strokeWidth={1.5} />}
      </button>
    </header>
  )
}

export default Navbar
