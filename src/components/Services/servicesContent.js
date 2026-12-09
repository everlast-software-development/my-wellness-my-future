/*
 * "Programs & Services" — the English (servicesContent.en.js) or the
 * Arabic (servicesContent.ar.js), for the page's language (i18n/lang.js).
 */
import { pick } from '../../i18n/lang.js'
import * as en from './servicesContent.en.js'
import * as ar from './servicesContent.ar.js'

export const { SERVICES } = pick(en, ar)
