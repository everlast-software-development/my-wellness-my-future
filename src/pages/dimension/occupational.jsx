import { pick } from '../../i18n/lang.js'
import { mountDimension } from './mount.jsx'
import en from './content/occupational.js'
import ar from './content/ar/occupational.js'

// entry for occupational-wellness.html
mountDimension(pick(en, ar))
