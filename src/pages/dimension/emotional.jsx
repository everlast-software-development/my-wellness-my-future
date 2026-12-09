import { pick } from '../../i18n/lang.js'
import { mountDimension } from './mount.jsx'
import en from './content/emotional.js'
import ar from './content/ar/emotional.js'

// entry for emotional-wellness.html
mountDimension(pick(en, ar))
