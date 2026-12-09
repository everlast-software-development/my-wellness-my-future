/*
 * The site's language: English or Arabic, one URL per page. The choice is
 * remembered in the browser (localStorage); `?lang=ar` / `?lang=en` in a
 * link sets it too. Each page's <head> runs the same check before the
 * first paint (see LANG_HEAD_SCRIPT) to put lang + dir on <html>, so an
 * Arabic page never flashes left-to-right.
 *
 * Switching reloads the page: the motion (split words, measured
 * sections) is built once from the page as rendered.
 */

const KEY = 'lang'

function readLang() {
  try {
    const q = new URLSearchParams(window.location.search).get('lang')
    if (q === 'ar' || q === 'en') localStorage.setItem(KEY, q)
    return localStorage.getItem(KEY) === 'ar' ? 'ar' : 'en'
  } catch {
    return 'en'
  }
}

export const LANG = readLang()
export const isAr = LANG === 'ar'

/** the English or the Arabic version of a piece of content (English if there's no Arabic) */
export const pick = (en, ar) => (isAr && ar ? ar : en)

/** switch language: remember it and reload (drops a ?lang= so it can't override) */
export function setLang(lang) {
  try {
    localStorage.setItem(KEY, lang)
  } catch {
    /* private mode: the ?lang= below still works for this visit */
  }
  const url = new URL(window.location.href)
  url.searchParams.delete('lang')
  if (lang === 'ar') url.searchParams.set('lang', 'ar')
  window.location.replace(url)
}
