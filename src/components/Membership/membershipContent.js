/*
 * Membership plans — the English (membershipContent.en.js) or the Arabic
 * (membershipContent.ar.js), for the page's language.
 */
import { useContent } from '../../i18n/LangProvider.jsx'
import * as en from './membershipContent.en.js'
import * as ar from './membershipContent.ar.js'

/** const { PLANS } = useMembershipContent() */
export const useMembershipContent = () => useContent(en, ar)
