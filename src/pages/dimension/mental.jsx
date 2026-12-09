import { pick } from '../../i18n/lang.js'
import { mountDimension } from './mount.jsx'
import en from './content/mental.js'
import ar from './content/ar/mental.js'

// entry for mental-wellness.html
mountDimension(pick(en, ar))
