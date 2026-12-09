/*
 * FAQs — the English (faqContent.en.js) or the Arabic (faqContent.ar.js),
 * for the page's language (i18n/lang.js).
 */
import { pick } from '../../i18n/lang.js'
import * as en from './faqContent.en.js'
import * as ar from './faqContent.ar.js'

export const { FAQS } = pick(en, ar)
