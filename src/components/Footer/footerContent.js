/*
 * Footer content — the English (footerContent.en.js) or the Arabic
 * (footerContent.ar.js), for the page's language (i18n/lang.js).
 */
import { pick } from '../../i18n/lang.js'
import * as en from './footerContent.en.js'
import * as ar from './footerContent.ar.js'

export const { JOIN_URL, CONTACT, EXPLORE, MORE_LINKS, CATEGORIES, SOCIALS } = pick(en, ar)
