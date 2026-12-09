/*
 * Contact Us copy — the English (contactContent.en.js) or the Arabic
 * (contactContent.ar.js), for the page's language (i18n/lang.js).
 */
import { pick } from '../../i18n/lang.js'
import * as en from './contactContent.en.js'
import * as ar from './contactContent.ar.js'

export const { PAGE_HEAD, INTRO, FORM, REACH, FAQ, CLOSING } = pick(en, ar)
