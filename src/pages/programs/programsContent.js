/*
 * Programs & Services copy — the English (programsContent.en.js) or the
 * Arabic (programsContent.ar.js), for the page's language (i18n/lang.js).
 */
import { pick } from '../../i18n/lang.js'
import * as en from './programsContent.en.js'
import * as ar from './programsContent.ar.js'

export const { PAGE_HEAD, INTRO, SERVICES, BIOFIT, MEMBERSHIP } = pick(en, ar)
