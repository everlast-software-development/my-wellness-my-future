/*
 * Testimonials — the English (testimonialsContent.en.js) or the Arabic
 * (testimonialsContent.ar.js), for the page's language (i18n/lang.js).
 */
import { pick } from '../../i18n/lang.js'
import * as en from './testimonialsContent.en.js'
import * as ar from './testimonialsContent.ar.js'

export const { TESTIMONIALS } = pick(en, ar)
