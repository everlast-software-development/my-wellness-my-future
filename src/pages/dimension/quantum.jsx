import { pick } from '../../i18n/lang.js'
import { mountDimension } from './mount.jsx'
import en from './content/quantum.js'
import ar from './content/ar/quantum.js'

// entry for quantum-wellness.html
mountDimension(pick(en, ar))
