/*
 * Wellness Categories copy — the English (categoriesContent.en.js) or the
 * Arabic (categoriesContent.ar.js), for the page's language.
 */
import { useContent } from '../../i18n/LangProvider.jsx'
import * as en from './categoriesContent.en.js'
import * as ar from './categoriesContent.ar.js'

/** const { PAGE_HEAD, WHY, DIMENSIONS, BOOK } = useCategoriesContent() */
export const useCategoriesContent = () => useContent(en, ar)
