/*
 * Runs in <head> before the first paint (written into every page by src/site/RootLayout.jsx).
 *  - a refresh starts at the top of the page
 *  - arriving at a #section (/#membership): the page scrolls there itself
 *  - arriving from another page of the site: start under the curtain
 *  - the intro loader has already played this visit: skip it
 */
;(function () {
  // a refresh always starts at the top: the browser restoring the old
  // scroll position mid-load would jump the page while the intro, the
  // pinned scenes and the vine are still being built and measured
  try {
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual'
    window.scrollTo(0, 0)
  } catch (e) {
    /* ignore */
  }
  // the same for a #section in the URL: the sections are in the page's
  // HTML, so the browser would jump to it while the page loads (and the
  // scroll animations, built on a page already scrolled, break). Keep
  // the hash aside instead: the page scrolls there once it's ready and
  // puts it back in the address (HomePage.jsx)
  try {
    if (location.hash) {
      window.__pendingHash = location.hash
      history.replaceState(history.state, '', location.pathname + location.search)
    }
  } catch (e) {
    /* ignore */
  }
  try {
    var html = document.documentElement
    if (sessionStorage.getItem('mwmf:curtain')) html.classList.add('curtain-in')
    if (sessionStorage.getItem('mwmf:intro')) html.classList.add('no-intro')
  } catch (e) {
    /* storage blocked: just play everything */
  }
})()
