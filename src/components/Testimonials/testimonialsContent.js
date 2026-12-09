/*
 * Testimonials — the English (testimonialsContent.en.js) or the Arabic
 * (testimonialsContent.ar.js), for the page's language.
 */
import { useContent } from '../../i18n/LangProvider.jsx'
import * as en from './testimonialsContent.en.js'
import * as ar from './testimonialsContent.ar.js'

/** const { TESTIMONIALS } = useTestimonialsContent() */
export const useTestimonialsContent = () => useContent(en, ar)
