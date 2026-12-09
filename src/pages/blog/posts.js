import { pick } from '../../i18n/lang.js'
import { POSTS as EN } from './posts.en.js'
import { POSTS_AR } from './posts.ar.js'

/*
 * The posts in this page's language. On Arabic pages each post takes its
 * Arabic title, excerpt and body from posts.ar.js where there is one;
 * any post not translated yet stays in English, and says so with `lang`
 * ('en' | 'ar'), so the page can mark its text lang="en" dir="ltr".
 */

function localize(post) {
  const ar = pick(null, POSTS_AR[post.slug]) // null on English pages
  if (!ar?.body) return { ...post, lang: 'en' }
  return { ...post, title: ar.title || post.title, excerpt: ar.excerpt || post.excerpt, body: ar.body, lang: 'ar' }
}

export const POSTS = EN.map(localize)

/** the post with this slug, or undefined */
export const findPost = (slug) => POSTS.find((p) => p.slug === slug)
