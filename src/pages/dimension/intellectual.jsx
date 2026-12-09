import { pick } from '../../i18n/lang.js'
import { mountDimension } from './mount.jsx'
import en from './content/intellectual.js'
import ar from './content/ar/intellectual.js'

// entry for intellectual-wellness.html
mountDimension(pick(en, ar))
