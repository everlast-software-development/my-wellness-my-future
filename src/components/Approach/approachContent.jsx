/*
 * "Who we are" copy — the English (approachContent.en.jsx) or the Arabic
 * (approachContent.ar.jsx), for the page's language.
 */
import { useContent } from '../../i18n/LangProvider.jsx'
import * as en from './approachContent.en.jsx'
import * as ar from './approachContent.ar.jsx'

/** const { INTRO, MISSION, VISION, PROMISE } = useApproachContent() */
export const useApproachContent = () => useContent(en, ar)
export { withItalics } from './approachContent.en.jsx'
