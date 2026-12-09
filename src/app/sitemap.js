import { localePath } from '@/i18n/lang.js'
import { DIMENSION_SLUGS, PATHS, postPath, SITE_URL } from '@/site/paths.js'
import { getPosts } from '@/views/blog/posts.js'

// sitemap.xml: every page in both languages, each pointing to its other
// language (built with the site)
export const dynamic = 'force-static'

export default function sitemap() {
  const posts = getPosts('en')
  const pages = [
    ...Object.values(PATHS).map((path) => ({ path })),
    ...Object.values(DIMENSION_SLUGS).map((slug) => ({ path: `/${slug}/` })),
    ...posts.map((p) => ({ path: postPath(p.slug), lastModified: p.date })),
  ]
  const url = (lang, path) => `${SITE_URL}${localePath(lang, path)}`
  return pages.flatMap(({ path, lastModified }) =>
    ['en', 'ar'].map((lang) => ({
      url: url(lang, path),
      ...(lastModified ? { lastModified } : {}),
      alternates: { languages: { en: url('en', path), ar: url('ar', path) } },
    })),
  )
}
