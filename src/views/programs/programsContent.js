/*
 * Programs & Services copy — the English (programsContent.en.js) or the
 * Arabic (programsContent.ar.js), for the page's language.
 */
import { useContent } from '../../i18n/LangProvider.jsx'
import * as en from './programsContent.en.js'
import * as ar from './programsContent.ar.js'

/** const { PAGE_HEAD, INTRO, SERVICES, BIOFIT, MEMBERSHIP } = useProgramsContent() */
export const useProgramsContent = () => useContent(en, ar)
