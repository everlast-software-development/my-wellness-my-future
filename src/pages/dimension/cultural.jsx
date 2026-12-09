import { pick } from '../../i18n/lang.js'
import { mountDimension } from './mount.jsx'
import en from './content/cultural.js'
import ar from './content/ar/cultural.js'

// entry for cultural-wellness.html
mountDimension(pick(en, ar))
