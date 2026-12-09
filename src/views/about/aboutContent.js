/*
 * About page copy — the English (aboutContent.en.js) or the Arabic
 * (aboutContent.ar.js), for the page's language.
 */
import { useContent } from '../../i18n/LangProvider.jsx'
import * as en from './aboutContent.en.js'
import * as ar from './aboutContent.ar.js'

/** const { PAGE_HEAD, WHO_WE_ARE, GOALS, MISSION_VISION } = useAboutContent() */
export const useAboutContent = () => useContent(en, ar)
