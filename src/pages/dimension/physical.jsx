import { pick } from '../../i18n/lang.js'
import { mountDimension } from './mount.jsx'
import en from './content/physical.js'
import ar from './content/ar/physical.js'

// entry for physical-wellness.html
mountDimension(pick(en, ar))
