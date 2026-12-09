/*
 * Page transitions between the site's pages (home ↔ about).
 *
 * The curtain markup + styles are written into every page by the root
 * layout (src/site/RootLayout.jsx: curtain.css, curtain-boot.js), so a new
 * page paints already covered. This module:
 *   initCurtain()  follows clicks on links to another page of the site:
 *                  the curtain rises, then the browser navigates
 *   liftCurtain()  call when the page is ready: the curtain lifts off
 *   markIntroSeen() the intro loader is for the first page of a visit only
 */

const CURTAIN_KEY = 'mwmf:curtain'
const INTRO_KEY = 'mwmf:intro'
// read when called: the module is also loaded while pages are pre-rendered
const root = () => document.documentElement

const store = {
  get: (k) => {
    try {
      return sessionStorage.getItem(k)
    } catch {
      return null
    }
  },
  set: (k, v) => {
    try {
      v == null ? sessionStorage.removeItem(k) : sessionStorage.setItem(k, v)
    } catch {
      /* storage blocked */
    }
  },
}

export const introSeen = () => root().classList.contains('no-intro')
export const markIntroSeen = () => store.set(INTRO_KEY, '1')

/** a link that leaves this page for another page of this site */
function pageLink(e) {
  if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return null
  const a = e.target.closest?.('a[href]')
  if (!a || (a.target && a.target !== '_self') || a.hasAttribute('download')) return null
  const url = new URL(a.href, location.href)
  if (url.origin !== location.origin) return null
  const here = location.pathname.replace(/index\.html$/, '')
  const there = url.pathname.replace(/index\.html$/, '')
  return there === here ? null : url // same page (#hash links) → scroll as usual
}

export function initCurtain() {
  const curtain = document.getElementById('curtain')
  if (!curtain) return () => {}

  let leaving = false
  const onClick = (e) => {
    const url = pageLink(e)
    if (!url) return
    e.preventDefault()
    if (leaving) return
    leaving = true

    const go = () => {
      store.set(CURTAIN_KEY, '1')
      location.href = url.href
    }
    root().classList.remove('curtain-in', 'curtain-out')
    root().classList.add('curtain-leave')
    // navigate once the panel covers the screen (fallback if no event)
    const timer = setTimeout(go, 750)
    curtain.addEventListener(
      'transitionend',
      (ev) => {
        if (ev.target !== curtain) return
        clearTimeout(timer)
        go()
      },
      { once: true },
    )
  }

  // back/forward from the browser's page cache: show the page again
  const onShow = (e) => {
    if (!e.persisted) return
    leaving = false
    root().classList.remove('curtain-leave', 'curtain-in', 'curtain-out')
    store.set(CURTAIN_KEY, null)
  }

  document.addEventListener('click', onClick)
  window.addEventListener('pageshow', onShow)
  return () => {
    document.removeEventListener('click', onClick)
    window.removeEventListener('pageshow', onShow)
  }
}

/** the page is ready: lift the curtain (no-op if we didn't arrive under it) */
export function liftCurtain() {
  store.set(CURTAIN_KEY, null)
  if (!root().classList.contains('curtain-in')) return
  const curtain = document.getElementById('curtain')
  // wait for the fonts (briefly), so no text swaps font as it's revealed,
  // then two frames, so the page under it has painted
  const fonts = document.fonts?.ready ?? Promise.resolve()
  Promise.race([fonts, new Promise((r) => setTimeout(r, 500))]).then(() => reveal(curtain))
}

function reveal(curtain) {
  requestAnimationFrame(() =>
    requestAnimationFrame(() => {
      root().classList.add('curtain-out')
      const done = () => root().classList.remove('curtain-in', 'curtain-out')
      const timer = setTimeout(done, 1000)
      curtain?.addEventListener(
        'transitionend',
        (ev) => {
          if (ev.target !== curtain) return
          clearTimeout(timer)
          done()
        },
        { once: true },
      )
    }),
  )
}
