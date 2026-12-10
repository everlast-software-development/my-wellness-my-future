'use client'

import { Check } from 'lucide-react'
import { useContent, useLocalePath } from '../../i18n/LangProvider.jsx'
import Navbar from '../../components/Navbar/Navbar.jsx'
import Footer from '../../components/Footer/Footer.jsx'
import Pill from '../../components/ui/Pill.jsx'
import PageHead from '../shared/PageHead.jsx'
import { Title } from '../shared/bits.jsx'
import './Dimension.css'

const COPY = {
  en: {
    onThisPage: 'On this page',
    ourAnswer: 'Our answer',
    book: 'Book a consultation',
    allCategories: 'All wellness categories',
    home: 'Home',
    wellness: 'Wellness',
    challenges: 'Challenges & potential impact',
    solutions: 'Solutions & what it includes',
    outcomes: 'Targeted outcomes',
  },
  ar: {
    onThisPage: 'في هذه الصفحة',
    ourAnswer: 'حلّنا',
    book: 'احجز استشارة',
    allCategories: 'جميع فئات العافية',
    home: 'الرئيسية',
    wellness: 'العافية',
    challenges: 'التحديات وأثرها المحتمل',
    solutions: 'الحلول وما تشمله',
    outcomes: 'النتائج المستهدفة',
  },
}

/*
 * One wellness dimension's page (Physical, Emotional, …), from its
 * content file in ./content — the live site's dimension pages, re-branded:
 *   head        the shared dark page head (title + breadcrumb)
 *   definition  copy + "on this page" links | photo
 *   challenges  six photo cards: the problem, then our answer
 *   solutions   a navy panel: six photo rows of what the care includes
 *   outcomes    the targeted outcomes, as a numbered list
 *   belief      a closing pull-quote, with the next steps
 * Then the shared footer.
 */

const num = (i) => String(i + 1).padStart(2, '0')

function Definition({ d, chapters }) {
  const T = useContent(COPY.en, COPY.ar)
  return (
    <section className="dx" aria-labelledby="dx-title">
      <div className="dx__copy">
        <p className="eyebrow" data-rise>
          {d.eyebrow}
        </p>
        <Title className="dx__title" id="dx-title" text={d.title} data-blur-words />
        <p className="dx__lead" data-rise>
          {d.lead}
        </p>
        <p className="dx__text" data-rise>
          {d.text}
        </p>

        {chapters.length > 0 && (
          <nav className="dx__toc" aria-label={T.onThisPage} data-rise>
            <p className="dx__toc-label">{T.onThisPage}</p>
            <ol>
              {chapters.map((c, i) => (
                <li key={c.id}>
                  <span aria-hidden="true">{num(i)}</span>
                  <a className="leaf-link" href={`#${c.id}`}>
                    {c.label}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        )}
      </div>

      <div className="dx__photo" data-rise>
        <img src={d.image} alt={d.imageAlt} width="1800" height="1300" decoding="async" />
      </div>
    </section>
  )
}

function Challenges({ c }) {
  const T = useContent(COPY.en, COPY.ar)
  return (
    <section className="dch" id="challenges" aria-labelledby="dch-title">
      <header className="dim-head">
        <p className="eyebrow eyebrow--center" data-rise>
          {c.eyebrow}
        </p>
        <Title className="dim-title" id="dch-title" text={c.title} />
        <p className="dim-text" data-rise>
          {c.text}
        </p>
      </header>

      <ol className="dch__grid m-swipe" data-rise-stagger>
        {c.items.map((it, i) => (
          <li key={it.title} className="dch__card">
            <div className="dch__photo">
              <img src={it.image} alt="" width="1800" height="1300" loading="lazy" decoding="async" />
              <span className="dch__num" aria-hidden="true">
                {num(i)}
              </span>
            </div>
            <div className="dch__body">
              <h3 className="dch__title">{it.title}</h3>
              <p className="dch__problem">{it.problem}</p>
              {/* not every live page pairs its challenges with an answer */}
              {it.answer && (
                <p className="dch__answer">
                  <span>{T.ourAnswer}</span>
                  {it.answer}
                </p>
              )}
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}

function Solutions({ s }) {
  return (
    <section className="dso" id="solutions" aria-labelledby="dso-title">
      <header className="dim-head">
        <p className="eyebrow eyebrow--center eyebrow--light" data-rise>
          {s.eyebrow}
        </p>
        <Title className="dim-title" id="dso-title" text={s.title} />
        <p className="dim-text" data-rise>
          {s.text}
        </p>
      </header>

      <ol className="dso__list m-swipe" data-rise-stagger>
        {s.items.map((it, i) => (
          <li key={it.title} className="dso__item">
            <div className="dso__photo">
              <img src={it.image} alt="" width="1800" height="1300" loading="lazy" decoding="async" />
            </div>
            <div className="dso__body">
              <span className="dso__num" aria-hidden="true">
                {num(i)}
              </span>
              <h3 className="dso__title">{it.title}</h3>
              <p className="dso__text">{it.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}

function Outcomes({ o }) {
  return (
    <section className="dou" id="outcomes" aria-labelledby="dou-title">
      <div className="dou__copy">
        <p className="eyebrow" data-rise>
          {o.eyebrow}
        </p>
        <Title className="dim-title" id="dou-title" text={o.title} data-blur-words />
        <p className="dim-text" data-rise>
          {o.text}
        </p>
      </div>

      <ol className="dou__list" data-rise-stagger>
        {o.items.map((it, i) => (
          <li key={it}>
            <span className="dou__num" aria-hidden="true">
              {num(i)}
            </span>
            <span className="dou__item">{it}</span>
            <span className="dou__check" aria-hidden="true">
              <Check size={14} strokeWidth={2.2} />
            </span>
          </li>
        ))}
      </ol>
    </section>
  )
}

function Belief({ b }) {
  const T = useContent(COPY.en, COPY.ar)
  const to = useLocalePath()
  return (
    <section className="dbe" aria-labelledby="dbe-label">
      <p className="eyebrow eyebrow--center" id="dbe-label" data-rise>
        {b.eyebrow}
      </p>
      <blockquote className="dbe__quote" data-blur-words>
        {b.quote}
      </blockquote>
      <p className="dbe__text" data-rise>
        {b.text}
      </p>
      <p className="dbe__closing" data-rise>
        {b.closing}
      </p>
      <div className="dbe__actions" data-rise>
        <Pill href="#contact">{T.book}</Pill>
        <a className="leaf-link" href={to('/wellness-categories/#dimensions')}>
          {T.allCategories}
        </a>
      </div>
    </section>
  )
}

// the sections the "on this page" links can point to (each is optional)
const CHAPTERS = ['challenges', 'solutions', 'outcomes']

function DimensionPage({ content }) {
  const T = useContent(COPY.en, COPY.ar)
  const to = useLocalePath()
  const chapters = CHAPTERS.filter((id) => content[id]).map((id) => ({ id, label: T[id] }))
  return (
    <div className="app subpage dimension-page" data-ready="true">
      <Navbar page="categories" />

      <main>
        <PageHead
          title={content.name}
          crumbs={[{ label: T.home, href: to('/') }, { label: T.wellness, href: to('/wellness-categories/') }, { label: content.name }]}
        />
        <Definition d={content.definition} chapters={chapters} />
        {content.challenges && <Challenges c={content.challenges} />}
        {content.solutions && <Solutions s={content.solutions} />}
        {content.outcomes && <Outcomes o={content.outcomes} />}
        {content.belief && <Belief b={content.belief} />}
      </main>

      <Footer base="/" />
    </div>
  )
}

export default DimensionPage
