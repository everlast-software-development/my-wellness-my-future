/*
 * Events & Campaigns copy — the English (eventsContent.en.js) or the
 * Arabic (eventsContent.ar.js), for the page's language.
 */
import { useContent } from '../../i18n/LangProvider.jsx'
import * as en from './eventsContent.en.js'
import * as ar from './eventsContent.ar.js'

/** const { PAGE_HEAD, EVENTS, CAMPAIGNS, CLOSING } = useEventsContent() */
export const useEventsContent = () => useContent(en, ar)
