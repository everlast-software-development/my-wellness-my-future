/*
 * About page copy — the English (aboutContent.en.js) or the Arabic
 * (aboutContent.ar.js), for the page's language (i18n/lang.js).
 */
import { pick } from '../../i18n/lang.js'
import * as en from './aboutContent.en.js'
import * as ar from './aboutContent.ar.js'

export const { PAGE_HEAD, WHO_WE_ARE, GOALS, MISSION_VISION } = pick(en, ar)
