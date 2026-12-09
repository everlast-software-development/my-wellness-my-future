/*
 * Arabic copy for the Wellness Categories page: the same exports and
 * shape as categoriesContent.en.js, Arabic text. Images, hrefs, ids,
 * icons and numbers are identical. `*…*` in a title = the accent.
 */

import { BadgeCheck, CalendarClock, ShieldCheck, Sparkles } from 'lucide-react'
import { DIMENSIONS as ICONS } from '../../components/Hero/dimensions.js'

const icon = (name) => ICONS.find((d) => d.name === name)?.icon

export const PAGE_HEAD = {
  title: 'فئات العافية',
  crumbs: [
    { label: 'الرئيسية', href: '/' },
    { label: 'فئات العافية' }, // current page
  ],
}

export const WHY = {
  eyebrow: 'لماذا تختارنا',
  title: 'ما الذي يجعلنا *الخيار الأنسب* لك',
  text: 'اكتشف ما يميّز نهجنا: رعاية شخصية مفعمة بالتعاطف، مبنية بالكامل حول رفاهك.',
  image: '/services/img5.webp',
  stats: [
    { label: 'خبرة المعالجين', value: 95 },
    { label: 'مرونة الوصول', value: 92 },
    { label: 'خطط مصمّمة لك', value: 96 },
  ],
  features: [
    {
      title: 'رعاية مصمّمة لك',
      text: 'كل جلسة مصمّمة وفق احتياجاتك وتفضيلاتك وأهداف نموّك الشخصي.',
      icon: Sparkles,
    },
    {
      title: 'خبراء موثوقون',
      text: 'معالجونا معتمدون وأصحاب خبرة، وملتزمون بتقديم رعاية آمنة وأخلاقية.',
      icon: BadgeCheck,
    },
    {
      title: 'وصول مرن',
      text: 'اختر جلسات عبر الإنترنت أو حضورية تناسب جدولك.',
      icon: CalendarClock,
    },
    {
      title: 'مساحة آمنة',
      text: 'مساحة آمنة تُحترم فيها خصوصيتك وقصتك احترامًا كاملًا.',
      icon: ShieldCheck,
    },
  ],
}

export const DIMENSIONS = {
  eyebrow: 'فئات العافية',
  title: 'حياة متوازنة عبر *10 أبعاد* للرفاه',
  text: 'العافية الحقيقية أكثر من مجرد صحة جسدية: إنها رحلة مترابطة تمسّ كل جانب من جوانب الحياة. وفي «صحتي – مستقبلي» نعتني بالأبعاد العشرة جميعها.',
  items: [
    {
      id: 'physical',
      title: 'العافية الجسدية',
      text: 'تدعم الأداء الأمثل للجسم عبر الفحوص التشخيصية والحركة واستراتيجيات التعافي.',
      href: '/physical-wellness.html',
      icon: icon('Physical'),
    },
    {
      id: 'emotional',
      title: 'العافية العاطفية',
      text: 'تنمّي الوعي الذاتي والمرونة النفسية والقدرة على تنظيم المشاعر.',
      href: '/emotional-wellness.html',
      icon: icon('Emotional'),
    },
    {
      id: 'mental',
      title: 'العافية الذهنية',
      text: 'أدوات للحدّ من الاحتراق الوظيفي، وتعزيز الأداء الإدراكي، ودعم المرونة الذهنية.',
      href: '/mental-wellness.html',
      icon: icon('Mental'),
    },
    {
      id: 'social',
      title: 'العافية الاجتماعية',
      text: 'تشجّع العلاقات الصحية وبيئات العمل والحياة الداعمة.',
      href: '/social-wellness.html',
      icon: icon('Social'),
    },
    {
      // "Spiritual" on the live page; "Quantum" everywhere else on the site
      id: 'quantum',
      title: 'العافية الكمّية',
      text: 'تعزّز السلام الداخلي والإحساس بالهدف والانسجام مع قيمك الشخصية، عبر ممارسات التأمّل والتفكّر.',
      href: '/quantum-wellness.html',
      icon: icon('Quantum'),
    },
    {
      id: 'financial',
      title: 'العافية المالية',
      text: 'تبني الوضوح والثقة ومهارات التخطيط المالي، وتشجّع على الإدارة المسؤولة.',
      href: '/financial-wellness.html',
      icon: icon('Financial'),
    },
    {
      id: 'intellectual',
      title: 'العافية الفكرية',
      text: 'تحفّز التعلّم مدى الحياة والإبداع والابتكار، واستكشاف الأفكار الجديدة.',
      href: '/intellectual-wellness.html',
      icon: icon('Intellectual'),
    },
    {
      id: 'cultural',
      title: 'العافية الثقافية',
      text: 'تحتفي بالهوية والتقاليد والقيم المشتركة، وتشجّع على الاعتزاز الثقافي والشمول والاحترام.',
      href: '/cultural-wellness.html',
      icon: icon('Cultural'),
    },
    {
      id: 'occupational',
      title: 'العافية المهنية',
      text: 'تدعم الرضا المهني والنموّ والتوازن: عمل هادف، وضغط أقل، واتجاه واضح.',
      href: '/occupational-wellness.html',
      icon: icon('Occupational'),
    },
    {
      id: 'environmental',
      title: 'العافية البيئية',
      text: 'تحسّن محيطك ليدعم صحتك النفسية والجسدية: نظيف وهادئ ومستدام.',
      href: '/environmental-wellness.html',
      icon: icon('Environmental'),
    },
  ],
}

export const BOOK = {
  eyebrow: 'احجز جلسة',
  title: 'ابدأ رحلتك نحو *العافية* معنا',
  text: 'مستعد للحديث؟ اختر أجواءً حضورية مريحة، أو خصوصية منزلك.',
  options: [
    {
      title: 'العلاج الحضوري',
      text: 'قابل أخصائيًا وجهًا لوجه، في غرفة هادئة وخاصة.',
      image: '/services/img6.webp',
      cta: { label: 'احجز موعدًا', href: '#contact' },
    },
    {
      title: 'جلسة علاج افتراضية',
      text: 'تحدّث إلى أخصائي عبر الإنترنت، من أي مكان تشعر فيه بالراحة.',
      image: '/services/img3.webp',
      cta: { label: 'احجز الآن عبر الإنترنت', href: '#contact' },
    },
  ],
  help: { text: 'تحتاج إلى مساعدة لتبدأ؟ نحن هنا من أجلك.', cta: { label: 'انضم إلينا', href: '/#membership' } },
}
