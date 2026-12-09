/*
 * "Who we are" copy — the English (approachContent.en.jsx) or the Arabic
 * (approachContent.ar.jsx), for the page's language (i18n/lang.js).
 */
import { pick } from '../../i18n/lang.js'
import * as en from './approachContent.en.jsx'
import * as ar from './approachContent.ar.jsx'

export const { INTRO, MISSION, VISION, PROMISE } = pick(en, ar)
export { withItalics } from './approachContent.en.jsx'
