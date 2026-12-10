'use client'

import { ArrowRight } from 'lucide-react'
import { useContent, useLocalePath } from '../../i18n/LangProvider.jsx'
import './page.css'

const COPY = {
  en: { crumbs: 'Breadcrumb' },
  ar: { crumbs: 'مسار التنقل' },
}

/* a line across the page that dips around the heading under it */
function CurveLine({ className = '' }) {
  return (
    <svg className={`curve-line ${className}`} viewBox="0 0 3000 262" preserveAspectRatio="xMidYMin slice" aria-hidden="true">
      <path d="M0 1 H840 C980 1 1010 50 1060 130 S1160 261 1290 261 H1710 C1840 261 1890 210 1940 130 S2020 1 2160 1 H3000" />
    </svg>
  )
}

/*
 * The inner pages' dark head: the page title and a breadcrumb inside a
 * curved sand line (like the home hero, dark).
 *   title   the page's name
 *   crumbs  [{ label, href? }] — the last one (no href) is this page
 *           (a site path is put in the page's language: '/' → '/ar/')
 */
function PageHead({ title, crumbs }) {
  const T = useContent(COPY.en, COPY.ar)
  const to = useLocalePath()
  return (
    <header className="page-head" id="top">
      <div className="page-head__inner">
        <CurveLine className="page-head__line" />

        <h1 className="page-head__title">{title}</h1>
        <nav className="page-head__crumbs" aria-label={T.crumbs}>
          <ol>
            {crumbs.map((c, i) => (
              <li key={c.label}>
                {i > 0 && <ArrowRight size={22} strokeWidth={1.5} aria-hidden="true" />}
                {c.href ? <a href={to(c.href)}>{c.label}</a> : <span aria-current="page">{c.label}</span>}
              </li>
            ))}
          </ol>
        </nav>
      </div>
    </header>
  )
}

export default PageHead
