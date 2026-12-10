/*
 * "Programs & Services" — the English (servicesContent.en.js) or the
 * Arabic (servicesContent.ar.js), for the page's language.
 */
import { useContent } from '../../i18n/LangProvider.jsx'
import * as en from './servicesContent.en.js'
import * as ar from './servicesContent.ar.js'

/** const { SERVICES } = useServicesContent() */
export const useServicesContent = () => useContent(en, ar)
