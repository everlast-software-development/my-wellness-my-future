import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { LOGO_PATH, LOGO_VIEWBOX } from '../assets/logo.js'
import { LangProvider } from '../i18n/LangProvider.jsx'
import '../index.css'

/*
 * The <html> of every page, in one language (English pages at /, Arabic
 * under /ar: two root layouts, app/(en) and app/(ar), both render this).
 *
 * Runs only while the pages are built. Besides the language and the
 * direction, it writes the page-transition curtain into every page: its
 * styles, the tiny first-paint script and its markup, so a page opened
 * from another one paints already covered — no flash.
 */

const read = (f) => readFileSync(join(process.cwd(), 'src/transition', f), 'utf8')
const CURTAIN_CSS = read('curtain.css')
const CURTAIN_BOOT = read('curtain-boot.js')

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#131c2b',
}

export default function RootLayout({ lang, children }) {
  return (
    // curtain-boot.js adds classes to <html> before React starts: expected
    <html lang={lang} dir={lang === 'ar' ? 'rtl' : 'ltr'} data-page="dark" style={{ background: '#131c2b' }} suppressHydrationWarning>
      <head>
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <style dangerouslySetInnerHTML={{ __html: CURTAIN_CSS }} />
        <script dangerouslySetInnerHTML={{ __html: CURTAIN_BOOT }} />
      </head>
      <body>
        <div id="curtain" aria-hidden="true">
          <div className="curtain__mark">
            <svg viewBox={LOGO_VIEWBOX} width="64" height="64">
              <path d={LOGO_PATH} fill="#ece5db" fillRule="evenodd" />
            </svg>
            <span className="curtain__rule" />
          </div>
        </div>
        <LangProvider lang={lang}>{children}</LangProvider>
      </body>
    </html>
  )
}
