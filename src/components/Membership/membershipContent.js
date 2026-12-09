/*
 * Membership plans — the English (membershipContent.en.js) or the Arabic
 * (membershipContent.ar.js), for the page's language (i18n/lang.js).
 */
import { pick } from '../../i18n/lang.js'
import * as en from './membershipContent.en.js'
import * as ar from './membershipContent.ar.js'

export const { PLANS } = pick(en, ar)
