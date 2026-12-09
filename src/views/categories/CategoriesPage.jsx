'use client'

import { ArrowUpRight } from 'lucide-react'
import { useContent, useLocalePath } from '../../i18n/LangProvider.jsx'
import Navbar from '../../components/Navbar/Navbar.jsx'
import Footer from '../../components/Footer/Footer.jsx'
import Pill from '../../components/ui/Pill.jsx'
import PageHead from '../shared/PageHead.jsx'
import { CountUp, Title, useSeen } from '../shared/bits.jsx'
import { useCategoriesContent } from './categoriesContent.js'
import './Categories.css'

const COPY = {
  en: { photoAlt: 'Two members of the My Wellness My Future community', explore: 'Explore' },
  ar: { photoAlt: 'عضوان من مجتمع «صحتي – مستقبلي»', explore: 'استكشف' },
}

/*
 * Wellness Categories — the live site's page, re-branded:
 *   head        the shared dark page head (title + breadcrumb)
 *   dimensions  the ten dimensions of well-being, as numbered cards (first)
 *   why         copy + three stat bars | photo; four reasons below
 *   book        a navy panel: walk-in or virtual therapy
 * Then the shared footer.
 */

/* a stat as a bar that fills to its value once it's on screen */
function StatBar({ label, value }) {
  const [ref, seen] = useSeen(0.6)
  return (
    <li ref={ref} className={`cw__stat${seen ? ' is-in' : ''}`} style={{ '--v': value / 100 }}>
      <span className="cw__stat-label">{label}</span>
      <span className="cw__stat-value">
        <CountUp value={value} suffix="%" />
      </span>
      <span className="cw__bar" aria-hidden="true" />
    </li>
  )
}

function Why() {
  const { WHY } = useCategoriesContent()
  const T = useContent(COPY.en, COPY.ar)
  return (
    <section className="cw" id="why" aria-labelledby="cw-title">
      <div className="cw__top">
        <div className="cw__copy">
          <p className="eyebrow" data-rise>
            {WHY.eyebrow}
          </p>
          <Title className="cw__title" id="cw-title" text={WHY.title} data-blur-words />
          <p className="cw__text" data-rise>
            {WHY.text}
          </p>
          <ul className="cw__stats" data-rise>
            {WHY.stats.map((s) => (
              <StatBar key={s.label} {...s} />
            ))}
          </ul>
        </div>
        <div className="cw__photo" data-rise>
          <img src={WHY.image} alt={T.photoAlt} width="1024" height="683" loading="lazy" decoding="async" />
        </div>
      </div>

      <ul className="cw__features" data-rise-stagger>
        {WHY.features.map(({ title, text, icon: Icon }) => (
          <li key={title} className="cw__feature">
            <span className="cw__feature-icon" aria-hidden="true">
              <Icon size={22} strokeWidth={1.5} />
            </span>
            <h3 className="cw__feature-title">{title}</h3>
            <p className="cw__feature-text">{text}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}

function Dimensions() {
  const { DIMENSIONS } = useCategoriesContent()
  const T = useContent(COPY.en, COPY.ar)
  return (
    <section className="cd" id="dimensions" aria-labelledby="cd-title">
      <header className="cd__head">
        <p className="eyebrow eyebrow--center" data-rise>
          {DIMENSIONS.eyebrow}
        </p>
        <Title className="cd__title" id="cd-title" text={DIMENSIONS.title} />
        <p className="cd__text" data-rise>
          {DIMENSIONS.text}
        </p>
      </header>

      <ol className="cd__grid" data-rise-stagger>
        {DIMENSIONS.items.map(({ id, title, text, href, icon: Icon }, i) => (
          <li key={id} id={id} className="cd__card">
            <div className="cd__card-top">
              <span className="cd__icon" aria-hidden="true">
                {Icon && <Icon size={22} strokeWidth={1.5} />}
              </span>
              <span className="cd__num" aria-hidden="true">
                {String(i + 1).padStart(2, '0')}
              </span>
            </div>
            <h3 className="cd__card-title">{title}</h3>
            <p className="cd__card-text">{text}</p>
            {/* the whole card is the link (stretched), the label shows where */}
            {/* our own dimension pages open here, the live site's in a new tab */}
            <a className="cd__more" href={href} {...(href.startsWith('http') && { target: '_blank', rel: 'noreferrer' })}>
              {T.explore} <span className="sr-only">{title}</span>
              <ArrowUpRight size={15} strokeWidth={1.75} aria-hidden="true" />
            </a>
          </li>
        ))}
      </ol>
    </section>
  )
}

function Book() {
  const { BOOK } = useCategoriesContent()
  return (
    <section className="cb" id="book" aria-labelledby="cb-title">
      <header className="cb__head">
        <p className="eyebrow eyebrow--center eyebrow--light" data-rise>
          {BOOK.eyebrow}
        </p>
        <Title className="cb__title" id="cb-title" text={BOOK.title} />
        <p className="cb__text" data-rise>
          {BOOK.text}
        </p>
      </header>

      <ul className="cb__options" data-rise-stagger>
        {BOOK.options.map((o) => (
          <li key={o.title} className="cb__option">
            <div className="cb__photo">
              <img src={o.image} alt="" width="1024" height="683" loading="lazy" decoding="async" />
            </div>
            <div className="cb__body">
              <div>
                <h3 className="cb__option-title">{o.title}</h3>
                <p className="cb__option-text">{o.text}</p>
              </div>
              <Pill href={o.cta.href} variant="light" className="cb__cta">
                {o.cta.label}
              </Pill>
            </div>
          </li>
        ))}
      </ul>

      <p className="cb__help" data-rise>
        {BOOK.help.text}{' '}
        <a href={BOOK.help.cta.href} className="leaf-link">
          {BOOK.help.cta.label}
        </a>
      </p>
    </section>
  )
}

function CategoriesPage() {
  const { PAGE_HEAD } = useCategoriesContent()
  const to = useLocalePath()

  return (
    <div className="app subpage categories-page" data-ready="true">
      <Navbar page="categories" />

      <main>
        <PageHead title={PAGE_HEAD.title} crumbs={PAGE_HEAD.crumbs} />
        {/* the ten categories come first: they're what this page is for */}
        <Dimensions />
        <Why />
        <Book />
      </main>

      <Footer base={to('/')} />
    </div>
  )
}

export default CategoriesPage
