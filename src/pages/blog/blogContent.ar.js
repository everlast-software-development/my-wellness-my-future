/*
 * Arabic copy for the blog pages: the same exports and shapes as
 * blogContent.en.js.
 */

const BRAND = 'صحتي مستقبلي'

export const PAGE_HEAD = {
  title: 'المدونة',
  crumbs: [
    { label: 'الرئيسية', href: '/' },
    { label: 'المدونة' }, // current page
  ],
}

export const POST_CRUMBS = [
  { label: 'الرئيسية', href: '/' },
  { label: 'المدونة', href: '/blog.html' },
]

export const META = {
  postTitle: (title) => `${title} — ${BRAND}`,
  notFoundTitle: `المقال غير موجود — ${BRAND}`,
}

export const CATEGORIES = {
  physical: 'العافية الجسدية',
  emotional: 'العافية العاطفية',
  mental: 'العافية الذهنية',
  social: 'العافية الاجتماعية',
  quantum: 'العافية الكمّية',
  financial: 'العافية المالية',
  intellectual: 'العافية الفكرية',
  cultural: 'العافية الثقافية',
  occupational: 'العافية المهنية',
  environmental: 'العافية البيئية',
}

export const CATEGORY_SHORT = {
  physical: 'الجسدية',
  emotional: 'العاطفية',
  mental: 'الذهنية',
  social: 'الاجتماعية',
  quantum: 'الكمّية',
  financial: 'المالية',
  intellectual: 'الفكرية',
  cultural: 'الثقافية',
  occupational: 'المهنية',
  environmental: 'البيئية',
}

const MONTHS = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر']

/** '2025-08-04' → '4 أغسطس 2025' */
export function formatDate(iso) {
  const [y, m, d] = iso.split('-').map(Number)
  return `${d} ${MONTHS[m - 1]} ${y}`
}

/** reading time with the Arabic plural: دقيقة / دقيقتان / 3–10 دقائق / 11+ دقيقة */
export function readingTime(min) {
  if (min <= 1) return 'قراءة في دقيقة واحدة'
  if (min === 2) return 'قراءة في دقيقتين'
  if (min <= 10) return `قراءة في ${min} دقائق`
  return `قراءة في ${min} دقيقة`
}

export const LISTING = {
  eyebrow: 'من مدونتنا',
  title: 'أفكار لحياة *متوازنة*',
  text: 'أدلة عملية، ونبذات عن برامجنا، وإجابات من فريقنا، عبر أبعاد الرفاه العشرة.',
  featured: 'أحدث مقال',
  filterLabel: 'تصفية المقالات حسب فئة العافية',
  all: 'كل المقالات',
  more: 'اقرأ المزيد',
  read: 'اقرأ المقال',
  loadMore: 'عرض مزيد من المقالات',
  showing: (n, total) => {
    if (total === 1) return 'مقال واحد'
    if (total === 2) return 'مقالان'
    const noun = total <= 10 ? 'مقالات' : 'مقالًا'
    return n === total ? `${total} ${noun}` : `عرض ${n} من أصل ${total} ${noun}`
  },
  empty: 'لا توجد مقالات في هذه الفئة بعد.',
}

export const POST = {
  listen: 'استمع إلى هذا المقال',
  noAudio: 'لا يدعم متصفحك تشغيل هذا الملف الصوتي.',
  untranslated: 'هذا المقال متاح باللغة الإنجليزية حاليًا، وستتوفر نسخته العربية قريبًا.',
  back: 'العودة إلى المدونة',
  nav: 'مزيد من المقالات',
  older: 'المقال الأقدم',
  newer: 'المقال الأحدث',
  related: { eyebrow: 'تابع القراءة', title: 'مقالات *ذات صلة*' },
  cta: {
    eyebrow: 'خطوتك التالية',
    title: 'هل أنت مستعد لبدء *رحلة العافية*؟',
    text: 'تحدّث إلى فريقنا عن خطة مصمّمة لك، حضوريًا أو عبر الإنترنت.',
    label: 'احجز استشارة',
    href: '#contact',
  },
  notFound: {
    title: 'المقال غير موجود',
    text: 'لم نتمكن من العثور على هذا المقال. ربما نُقل إلى مكان آخر، أو أن الرابط غير مكتمل.',
    back: 'العودة إلى المدونة',
  },
}
