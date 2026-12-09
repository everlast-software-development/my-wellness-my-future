/*
 * Runs in <head> before the first paint (inlined by vite.config.js).
 *  - a refresh starts at the top of the page
 *  - arriving from another page of the site: start under the curtain
 *  - the intro loader has already played this visit: skip it
 */
;(function () {
  // a refresh always starts at the top: the browser restoring the old
  // scroll position mid-load would jump the page while the intro, the
  // pinned scenes and the vine are still being built and measured
  // (in-page #links are scrolled to by the page once it's ready)
  try {
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual'
    window.scrollTo(0, 0)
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
