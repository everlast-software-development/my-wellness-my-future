/*
 * The blog's page copy — the English (blogContent.en.js) or the Arabic
 * (blogContent.ar.js), for the page's language.
 */
import { contentFor } from '../../i18n/lang.js'
import { useContent } from '../../i18n/LangProvider.jsx'
import * as en from './blogContent.en.js'
import * as ar from './blogContent.ar.js'

/** const { PAGE_HEAD, POST_CRUMBS, META, CATEGORIES, CATEGORY_SHORT, formatDate, readingTime, LISTING, POST } = useBlogContent() */
export const useBlogContent = () => useContent(en, ar)

/** the same, for a language: for server code (page titles: META.postTitle(title), META.notFoundTitle) */
export const blogContentFor = (lang) => contentFor(lang, en, ar)
