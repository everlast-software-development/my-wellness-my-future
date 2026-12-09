import { pick } from '../../i18n/lang.js'
import { mountDimension } from './mount.jsx'
import en from './content/financial.js'
import ar from './content/ar/financial.js'

// entry for financial-wellness.html
mountDimension(pick(en, ar))
