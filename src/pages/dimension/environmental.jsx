import { pick } from '../../i18n/lang.js'
import { mountDimension } from './mount.jsx'
import en from './content/environmental.js'
import ar from './content/ar/environmental.js'

// entry for environmental-wellness.html
mountDimension(pick(en, ar))
