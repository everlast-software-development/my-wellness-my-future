/*
 * Footer content — Arabic. Same shape as footerContent.en.js; links, phone,
 * email and socials come from there.
 */
import * as en from './footerContent.en.js'

const hrefs = (list, labels) => list.map((l, i) => ({ ...l, label: labels[i] }))

export const JOIN_URL = en.JOIN_URL

export const CONTACT = {
  ...en.CONTACT,
  address: ['446 شارع الخليج العربي', 'البطين، أبوظبي، الإمارات العربية المتحدة'],
}

export const EXPLORE = hrefs(en.EXPLORE, [
  'الرئيسية',
  'من نحن',
  'البرامج والخدمات',
  'آراء أعضائنا',
  'العضوية',
  'الأسئلة الشائعة',
])

export const MORE_LINKS = hrefs(en.MORE_LINKS, ['الفعاليات والحملات', 'المدونة', 'تواصل معنا'])

export const CATEGORIES = hrefs(en.CATEGORIES, [
  'الجسدية',
  'العاطفية',
  'الذهنية',
  'الاجتماعية',
  'الكمّية',
  'المهنية',
  'البيئية',
  'المالية',
  'الفكرية',
  'الثقافية',
])

// brand names stay in Latin (Footer.jsx also picks the icon by label)
export const SOCIALS = en.SOCIALS
