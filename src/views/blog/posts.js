import { useLang } from '../../i18n/LangProvider.jsx'
import { POSTS as EN } from './posts.en.js'
import { POSTS_AR } from './posts.ar.js'

/*
 * The posts in a language. In Arabic each post takes its Arabic title,
 * excerpt and body from posts.ar.js where there is one; any post not
 * translated yet stays in English, and says so with `fallback: true`, so
 * the page can mark its text lang="en" dir="ltr".
 *
 * getPosts / getPost are plain functions (safe on the server: routes,
 * metadata); components use the usePosts() hook.
 */

function localize(post, lang) {
  if (lang !== 'ar') return post
  const ar = POSTS_AR[post.slug]
  if (!ar?.body) return { ...post, fallback: true }
  return { ...post, title: ar.title || post.title, excerpt: ar.excerpt || post.excerpt, body: ar.body }
}

// built once per language
const cache = {}

/** every post in a language ('en' | 'ar'), newest first */
export function getPosts(lang) {
  const key = lang === 'ar' ? 'ar' : 'en'
  if (!cache[key]) cache[key] = EN.map((p) => localize(p, key))
  return cache[key]
}

/** the post with this slug in a language, or undefined */
export const getPost = (lang, slug) => getPosts(lang).find((p) => p.slug === slug)

/** const POSTS = usePosts(): the posts in this page's language */
export const usePosts = () => getPosts(useLang())
