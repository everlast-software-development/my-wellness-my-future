/*
 * FAQs — the English (faqContent.en.js) or the Arabic (faqContent.ar.js),
 * for the page's language.
 */
import { useContent } from '../../i18n/LangProvider.jsx'
import * as en from './faqContent.en.js'
import * as ar from './faqContent.ar.js'

/** const { FAQS } = useFaqContent() */
export const useFaqContent = () => useContent(en, ar)
