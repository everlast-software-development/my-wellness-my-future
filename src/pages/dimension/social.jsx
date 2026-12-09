import { pick } from '../../i18n/lang.js'
import { mountDimension } from './mount.jsx'
import en from './content/social.js'
import ar from './content/ar/social.js'

// entry for social-wellness.html
mountDimension(pick(en, ar))
