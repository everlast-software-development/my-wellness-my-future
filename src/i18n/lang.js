/*
 * The site's two languages. English lives at the root (/about-us/), Arabic
 * under /ar (/ar/about-us/): the language comes from the URL, so every
 * page is built once per language, ahead of time.
 *
 * Plain helpers only (no React): safe in server files (metadata, routes)
 * and client components alike. The hooks are in LangProvider.jsx.
 */

export const LANGS = ['en', 'ar']

/** the English or the Arabic version of a piece of content (English if there's no Arabic) */
export const byLang = (lang, en, ar) => (lang === 'ar' && ar != null ? ar : en)

/** a site path in a language: '/about-us/' → '/ar/about-us/' in Arabic */
export function localePath(lang, path) {
  if (lang !== 'ar' || typeof path !== 'string' || !path.startsWith('/') || path.startsWith('//')) return path
  if (path === '/ar' || path.startsWith('/ar/')) return path
  return `/ar${path}`
}

/** the same page in the other language */
export function otherLangPath(lang, pathname) {
  const path = pathname.endsWith('/') ? pathname : `${pathname}/` // the site's URLs end in a slash
  if (lang === 'ar') return path.replace(/^\/ar(?=\/)/, '') || '/'
  return localePath('ar', path)
}

/*
 * Content in Arabic: every internal link in it (`href: '/…'`) points to
 * the Arabic page. Walks plain objects and arrays only (React elements,
 * functions and the like are left alone); cached per content object.
 */
const cache = new WeakMap()

function localizeHrefs(value) {
  if (Array.isArray(value)) return value.map(localizeHrefs)
  if (!value || typeof value !== 'object' || value.$$typeof) return value
  // plain objects and `import * as en` module objects (null prototype) only
  const proto = Object.getPrototypeOf(value)
  if (proto !== Object.prototype && proto !== null) return value
  const out = {}
  for (const [k, v] of Object.entries(value)) out[k] = k === 'href' ? localePath('ar', v) : localizeHrefs(v)
  return out
}

/** content for a language, with its links in that language too */
export function contentFor(lang, en, ar) {
  const picked = byLang(lang, en, ar)
  if (lang !== 'ar' || !picked || typeof picked !== 'object') return picked
  if (!cache.has(picked)) cache.set(picked, localizeHrefs(picked))
  return cache.get(picked)
}
