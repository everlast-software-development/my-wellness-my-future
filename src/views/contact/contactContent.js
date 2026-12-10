/*
 * Contact Us copy — the English (contactContent.en.js) or the Arabic
 * (contactContent.ar.js), for the page's language.
 */
import { useContent } from '../../i18n/LangProvider.jsx'
import * as en from './contactContent.en.js'
import * as ar from './contactContent.ar.js'

/** const { PAGE_HEAD, INTRO, FORM, REACH, FAQ, CLOSING } = useContactContent() */
export const useContactContent = () => useContent(en, ar)
