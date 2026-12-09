import { localePath } from '../i18n/lang.js'
import { SITE_URL } from './paths.js'

/*
 * Each page's <title> and description, in both languages, and the
 * metadata Next.js writes into the page's <head>: canonical URL, the
 * other language's URL (hreflang) and the social-preview basics.
 */

const BRAND = { en: 'My Wellness My Future', ar: 'صحتي مستقبلي' }

export const PAGE_META = {
  home: {
    en: {
      title: 'My Wellness My Future — Wellness is a way of living',
      description: 'Discover the dimensions of a healthier, more balanced and meaningful life.',
    },
    ar: {
      title: 'صحتي مستقبلي — العافية أسلوب حياة',
      description: 'اكتشف أبعاد حياة أكثر صحة وتوازنًا ومعنى.',
    },
  },
  about: {
    en: {
      title: 'About Us — My Wellness My Future',
      description:
        'Who we are: a growing community, founded with Everlast Wellness Medical Center in Abu Dhabi, empowering women to take control of their wellness.',
    },
    ar: {
      title: 'من نحن — صحتي مستقبلي',
      description:
        'من نحن: مجتمع متنامٍ تأسّس بالشراكة مع مركز إيفرلاست ويلنس الطبي في أبوظبي، يمكّن المرأة من الإمساك بزمام عافيتها.',
    },
  },
  programs: {
    en: {
      title: 'Programs & Services — My Wellness My Future',
      description:
        'Preventive health, mental health support, regenerative & aesthetic care, the My BioFit programs and wellness memberships, designed for Emirati employees.',
    },
    ar: {
      title: 'البرامج والخدمات — صحتي مستقبلي',
      description:
        'الصحة الوقائية، ودعم الصحة النفسية، والرعاية التجديدية والتجميلية، وبرامج My BioFit، وباقات عضوية العافية، مصمّمة للموظفين الإماراتيين.',
    },
  },
  categories: {
    en: {
      title: 'Wellness Categories — My Wellness My Future',
      description:
        'Balanced living through 10 dimensions of well-being, from physical and emotional to financial and environmental wellness. Book walk-in or virtual therapy.',
    },
    ar: {
      title: 'فئات العافية — صحتي مستقبلي',
      description:
        'حياة متوازنة عبر 10 أبعاد للرفاه، من العافية الجسدية والعاطفية إلى العافية المالية والبيئية. احجز جلسة علاج حضورية أو افتراضية.',
    },
  },
  events: {
    en: {
      title: 'Events & Campaigns — My Wellness My Future',
      description:
        'Monthly awareness events on hormone wellness, mental health and returning to work, plus free check-up campaigns for Emirati employees, from Ramadan screening to preventive health days.',
    },
    ar: {
      title: 'الفعاليات والحملات — صحتي مستقبلي',
      description:
        'فعاليات توعوية شهرية حول صحة الهرمونات والصحة النفسية والعودة إلى العمل، وحملات فحص مجانية للموظفين الإماراتيين في رمضان وأيام الصحة الوقائية.',
    },
  },
  blog: {
    en: {
      title: 'Blog — My Wellness My Future',
      description:
        'Articles and practical guides from My Wellness My Future on physical, mental, emotional and social wellness, and every dimension of well-being.',
    },
    ar: {
      title: 'المدونة — صحتي مستقبلي',
      description:
        'مقالات وأدلة عملية من «صحتي – مستقبلي» عن العافية الجسدية والذهنية والعاطفية والاجتماعية، وسائر أبعاد الرفاه العشرة.',
    },
  },
  contact: {
    en: {
      title: 'Contact Us — My Wellness My Future',
      description:
        'Get in touch with My Wellness My Future in Abu Dhabi: send us a message, call us, or visit us at 446 Al Khaleej Al Arabi St, Al Bateen. We are here to listen.',
    },
    ar: {
      title: 'تواصل معنا — صحتي مستقبلي',
      description:
        'تواصل مع «صحتي – مستقبلي» في أبوظبي: أرسل لنا رسالة، أو اتصل بنا، أو زرنا في 446 شارع الخليج العربي، البطين. نحن هنا لنصغي إليك.',
    },
  },
}

/** the English dimension pages' descriptions (the Arabic pages use their definition's lead) */
export const DIMENSION_DESCRIPTIONS = {
  physical:
    'Physical wellness for Emirati professionals: functional diagnostics, nutrition, therapeutic exercise, regenerative therapies and recovery, for more energy and long-term health.',
  emotional:
    'Emotional wellness for Emirati professionals: self-awareness, resilience and emotional regulation, with personalized support for stress and burnout.',
  mental:
    'Mental and cognitive wellness for Emirati professionals: tools to reduce burnout, sharpen focus and support mental agility.',
  social:
    'Social wellness for Emirati professionals: healthy relationships, connection and supportive work-life environments.',
  quantum:
    'Quantum wellness for Emirati professionals: inner peace, purpose and alignment with your values, through reflective practice.',
  financial:
    'Financial wellness for Emirati professionals: clarity, confidence and planning skills for responsible money management.',
  intellectual:
    'Intellectual wellness for Emirati professionals: lifelong learning, creativity, innovation and the exploration of new ideas.',
  cultural:
    'Cultural wellness for Emirati professionals: identity, traditions and shared values, with pride, inclusion and respect.',
  occupational:
    'Occupational wellness for Emirati professionals: purposeful work, professional growth, balance and less stress.',
  environmental:
    'Environmental wellness for Emirati professionals: clean, calming, sustainable surroundings that support mental and physical health.',
}

/** "<page> — <brand>" in the page's language */
export const titleWithBrand = (lang, name) => `${name} — ${BRAND[lang] ?? BRAND.en}`

/**
 * Next.js metadata for a page: its title and description, plus the
 * canonical URL and the same page in the other language.
 *   path: the English path ('/about-us/'); image: a social-preview photo
 */
export function buildMetadata({ lang, path, title, description, image, type = 'website' }) {
  const url = (l) => `${SITE_URL}${localePath(l, path)}`
  return {
    title,
    description,
    alternates: {
      canonical: url(lang),
      languages: { en: url('en'), ar: url('ar'), 'x-default': url('en') },
    },
    openGraph: {
      type,
      url: url(lang),
      title,
      description,
      siteName: BRAND[lang] ?? BRAND.en,
      locale: lang === 'ar' ? 'ar_AE' : 'en_AE',
      ...(image ? { images: [{ url: `${SITE_URL}${image}` }] } : {}),
    },
  }
}

/** metadata for one of the fixed pages above */
export const pageMetadata = (key, lang, path, image) => buildMetadata({ lang, path, image, ...PAGE_META[key][lang] })
