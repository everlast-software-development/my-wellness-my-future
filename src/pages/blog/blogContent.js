import { pick } from '../../i18n/lang.js'
import * as en from './blogContent.en.js'
import * as ar from './blogContent.ar.js'

export const { PAGE_HEAD, POST_CRUMBS, META, CATEGORIES, CATEGORY_SHORT, formatDate, readingTime, LISTING, POST } = pick(en, ar)
