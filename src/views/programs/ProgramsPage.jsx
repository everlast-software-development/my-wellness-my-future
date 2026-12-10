'use client'

import { Brain, Check, Leaf, ShieldPlus, Sparkles } from 'lucide-react'
import Navbar from '../../components/Navbar/Navbar.jsx'
import Footer from '../../components/Footer/Footer.jsx'
import Pill from '../../components/ui/Pill.jsx'
import PageHead from '../shared/PageHead.jsx'
import { CountUp, Title } from '../shared/bits.jsx'
import { useContent, useLocalePath } from '../../i18n/LangProvider.jsx'
import { useProgramsContent } from './programsContent.js'
import './Programs.css'

// each service's mark (in place of a number: reads the same in both languages)
const SERVICE_ICONS = { preventive: ShieldPlus, 'mental-health': Brain, regenerative: Sparkles }

const COPY = {
  en: {
    introAlt: 'A smiling member of the My Wellness My Future community',
    book: 'Book a consultation',
    featured: 'Most chosen',
    membership: 'Membership',
    idealFor: 'Ideal for:',
  },
  ar: {
    introAlt: 'عضوة مبتسمة من مجتمع «صحتي – مستقبلي»',
    book: 'احجز استشارة',
    featured: 'الأكثر اختيارًا',
    membership: 'العضوية',
    idealFor: 'مثالية لـ:',
  },
}

/*
 * Programs & Services — the live site's page, re-branded:
 *   head        the shared dark page head (title + breadcrumb)
 *   intro       portrait with a "91%" stat card | copy + the two formats
 *   services    three chapters: a sticky photo beside the copy and its
 *               list (the photo swaps sides)
 *   biofit      the flagship program: copy + photo, then its four stages
 *               on a timeline
 *   membership  a navy panel with the three packages
 * Then the shared footer.
 */

function Intro() {
  const { INTRO } = useProgramsContent()
  const T = useContent(COPY.en, COPY.ar)
  const { stat } = INTRO
  return (
    <section className="pi" aria-labelledby="pi-title">
      <div className="pi__media" data-rise>
        <img src={INTRO.image} alt={T.introAlt} width="900" height="1300" decoding="async" />
        <div className="pi__stat">
          <p className="pi__stat-value" aria-label={`${stat.value}${stat.suffix}`}>
            <CountUp value={stat.value} suffix={stat.suffix} />
          </p>
          <div>
            <p className="pi__stat-label">{stat.label}</p>
            <p className="pi__stat-text">{stat.text}</p>
          </div>
        </div>
      </div>

      <div className="pi__copy">
        <p className="eyebrow" data-rise>
          {INTRO.eyebrow}
        </p>
        <Title className="pi__title" id="pi-title" text={INTRO.title} data-blur-words />
        <p className="pi__text" data-rise>
          {INTRO.text}
        </p>

        <ul className="pi__formats" data-rise-stagger>
          {INTRO.formats.map(({ title, text, icon: Icon }) => (
            <li key={title} className="pi__format">
              <span className="pi__format-icon" aria-hidden="true">
                <Icon size={22} strokeWidth={1.5} />
              </span>
              <h3 className="pi__format-title">{title}</h3>
              <p className="pi__format-text">{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function Services() {
  const { SERVICES } = useProgramsContent()
  return (
    <section className="ps" id="services" aria-labelledby="ps-title">
      <header className="ps__head">
        <p className="eyebrow eyebrow--center" data-rise>
          {SERVICES.eyebrow}
        </p>
        <Title className="ps__title" id="ps-title" text={SERVICES.title} />
        <p className="ps__text" data-rise>
          {SERVICES.text}
        </p>
      </header>

      <div className="ps__list">
        {SERVICES.items.map((s, i) => {
          const Icon = SERVICE_ICONS[s.id] ?? Leaf
          return (
          <article key={s.id} id={s.id} className={`ps__item${i % 2 ? ' ps__item--flip' : ''}`} aria-labelledby={`${s.id}-title`}>
            <div className="ps__media">
              <div className="ps__photo" data-rise>
                <img src={s.image} alt="" width="1376" height="768" loading="lazy" decoding="async" />
              </div>
            </div>

            <div className="ps__body">
              <div className="ps__meta" data-rise>
                <span className="ps__mark" aria-hidden="true">
                  <Icon size={24} strokeWidth={1.5} />
                </span>
                <h3 className="ps__item-title" id={`${s.id}-title`}>
                  {s.title}
                </h3>
              </div>
              <p className="ps__lead" data-rise>
                {s.lead}
              </p>
              <p className="ps__item-text" data-rise>
                {s.text}
              </p>

              <p className="eyebrow ps__list-label" data-rise>
                {s.listLabel}
              </p>
              <ul className="ps__points" data-rise-stagger>
                {s.list.map((item) => (
                  <li key={item}>
                    <span className="ps__check" aria-hidden="true">
                      <Check size={13} strokeWidth={2.2} />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>

              <p className="ps__note" data-rise>
                <Leaf size={18} strokeWidth={1.5} aria-hidden="true" />
                <span>{s.note}</span>
              </p>
            </div>
          </article>
          )
        })}
      </div>
    </section>
  )
}

function BioFit() {
  const { BIOFIT } = useProgramsContent()
  const T = useContent(COPY.en, COPY.ar)
  return (
    <section className="pb" id={BIOFIT.id} aria-labelledby="pb-title">
      <div className="pb__top">
        <div className="pb__copy">
          <p className="eyebrow" data-rise>
            {BIOFIT.eyebrow}
          </p>
          <Title className="pb__title" id="pb-title" text={BIOFIT.title} data-blur-words />
          <p className="pb__text" data-rise>
            {BIOFIT.text}
          </p>
          <div data-rise>
            <Pill href="#contact" className="pb__cta">
              {T.book}
            </Pill>
          </div>
        </div>
        <div className="pb__photo" data-rise>
          <img src={BIOFIT.image} alt="" width="1800" height="1300" loading="lazy" decoding="async" />
        </div>
      </div>

      {/* the four stages, on one line that runs through them */}
      <ol className="pb__stages" data-rise-stagger>
        {BIOFIT.stages.map((s) => (
          <li key={s.title} className="pb__stage">
            <span className="pb__dot" aria-hidden="true" />
            <p className="pb__months">
              {s.months}
              <span>{s.unit}</span>
            </p>
            <h3 className="pb__stage-title">{s.title}</h3>
            <p className="pb__stage-text">{s.text}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}

function Membership() {
  const { MEMBERSHIP } = useProgramsContent()
  const T = useContent(COPY.en, COPY.ar)
  return (
    <section className="pm" id={MEMBERSHIP.id} aria-labelledby="pm-title">
      <header className="pm__head">
        <p className="eyebrow eyebrow--center eyebrow--light" data-rise>
          {MEMBERSHIP.eyebrow}
        </p>
        <Title className="pm__title" id="pm-title" text={MEMBERSHIP.title} />
        <p className="pm__text" data-rise>
          {MEMBERSHIP.text}
        </p>
      </header>

      <ul className="pm__tiers" data-rise-stagger>
        {MEMBERSHIP.tiers.map((t) => (
          <li key={t.name} className={`pm__tier${t.featured ? ' pm__tier--featured' : ''}`}>
            {t.featured && <span className="pm__badge">{T.featured}</span>}
            {/* the name, with a small "Membership" caption under it (display: block) */}
            <h3 className="pm__tier-name">
              {t.name} <span>{T.membership}</span>
            </h3>
            <p className="pm__ideal">
              {T.idealFor} {t.ideal}
            </p>
            <ul className="pm__benefits">
              {t.benefits.map((b) => (
                <li key={b}>
                  <Check size={15} strokeWidth={2} aria-hidden="true" />
                  {b}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>

      <div className="pm__cta" data-rise>
        <Pill href={MEMBERSHIP.cta.href} variant="light">
          {MEMBERSHIP.cta.label}
        </Pill>
      </div>
    </section>
  )
}

function ProgramsPage() {
  const { PAGE_HEAD } = useProgramsContent()
  const to = useLocalePath()

  return (
    <div className="app subpage programs-page" data-ready="true">
      <Navbar page="programs" />

      <main>
        <PageHead title={PAGE_HEAD.title} crumbs={PAGE_HEAD.crumbs} />
        <Intro />
        <Services />
        <BioFit />
        <Membership />
      </main>

      <Footer base={to('/')} />
    </div>
  )
}

export default ProgramsPage
