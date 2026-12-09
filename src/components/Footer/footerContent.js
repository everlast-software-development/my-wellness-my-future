/*
 * Footer content — the English (footerContent.en.js) or the Arabic
 * (footerContent.ar.js), for the page's language.
 */
import { useContent } from '../../i18n/LangProvider.jsx'
import * as en from './footerContent.en.js'
import * as ar from './footerContent.ar.js'

/** const { JOIN_URL, CONTACT, EXPLORE, MORE_LINKS, CATEGORIES, SOCIALS } = useFooterContent() */
export const useFooterContent = () => useContent(en, ar)
