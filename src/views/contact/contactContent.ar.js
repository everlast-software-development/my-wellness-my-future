/*
 * Contact Us, in Arabic: the same shape as contactContent.en.js.
 */

import { CONTACT, SOCIALS } from '../../components/Footer/footerContent.ar.js'

export const PAGE_HEAD = {
  title: 'تواصل معنا',
  crumbs: [
    { label: 'الرئيسية', href: '/' },
    { label: 'تواصل معنا' }, // current page
  ],
}

export const INTRO = {
  eyebrow: 'لنتحدّث',
  title: 'لنتحدّث، فالتعافي يبدأ *بتواصل حقيقي*',
  text: 'سواء كان لديك سؤال، أو تحتاج إلى توجيه، أو ترغب ببساطة في التواصل، فنحن هنا لنصغي إليك باهتمام ونساعدك على أن تخطو خطوتك التالية نحو التعافي.',
  follow: 'تابعنا',
  socials: SOCIALS,
}

export const FORM = {
  title: 'أرسل لنا رسالة',
  required: 'مطلوب',
  fields: [
    {
      name: 'firstName',
      label: 'الاسم الأول',
      placeholder: 'أدخل اسمك الأول',
      required: true,
      autoComplete: 'given-name',
    },
    {
      name: 'lastName',
      label: 'اسم العائلة',
      placeholder: 'أدخل اسم العائلة',
      required: true,
      autoComplete: 'family-name',
    },
    {
      name: 'email',
      label: 'البريد الإلكتروني',
      placeholder: 'أدخل بريدك الإلكتروني',
      required: true,
      type: 'email',
      inputMode: 'email',
      autoComplete: 'email',
    },
    {
      name: 'phone',
      label: 'رقم الهاتف المتحرك',
      placeholder: '+971 50 123 4567', // the input is left to right (a number)
      required: true,
      type: 'tel',
      inputMode: 'tel',
      autoComplete: 'tel',
    },
    {
      name: 'subject',
      label: 'الموضوع',
      placeholder: 'عمّ تودّ أن تحدّثنا؟',
      wide: true,
    },
    {
      name: 'message',
      label: 'الرسالة',
      placeholder: 'أخبرنا بسبب تواصلك معنا',
      multiline: true,
      wide: true,
    },
  ],
  errors: {
    firstName: 'يُرجى إدخال اسمك الأول.',
    lastName: 'يُرجى إدخال اسم العائلة.',
    email: 'يُرجى إدخال بريدك الإلكتروني.',
    emailFormat: 'يُرجى إدخال بريد إلكتروني صحيح، مثل name@example.com.',
    phone: 'يُرجى إدخال رقم هاتفك المتحرك.',
    phoneFormat: 'يُرجى إدخال رقم هاتف صحيح (أرقام ومسافات وعلامة + فقط).',
  },
  summary: 'يُرجى مراجعة الحقول المحدّدة.',
  submit: 'إرسال',
  sending: 'جارٍ الإرسال…',
  // عندما يتعذّر الإرسال (حسب رمز الخطأ من الخادم)
  failed: {
    too_many: 'لقد أرسلت عدة رسائل خلال وقت قصير. يُرجى المحاولة مجددًا بعد بضع دقائق.',
    captchaNeeded: 'لحظة من فضلك، نُجري تحققًا أمنيًا سريعًا. يُرجى الضغط على إرسال مرة أخرى.',
    captcha: 'لم يكتمل التحقق الأمني. يُرجى المحاولة مجددًا.',
    invalid: 'يُرجى مراجعة الحقول المحدّدة.',
    default: 'عذرًا، تعذّر إرسال رسالتك. يُرجى المحاولة مجددًا أو مراسلتنا عبر البريد الإلكتروني مباشرةً.',
  },
  success: {
    title: 'شكرًا لك، سنتواصل معك قريبًا',
    text: 'وصلتنا رسالتك، وسيردّ عليك أحد أعضاء فريقنا في أقرب وقت.',
    again: 'أرسل رسالة أخرى',
  },
}

export const REACH = {
  eyebrow: 'تواصل معنا',
  title: 'طرق أخرى *للوصول إلينا*',
  cards: [
    {
      id: 'location',
      title: 'موقعنا',
      lines: ['446 شارع الخليج العربي', 'البطين، أبوظبي، الإمارات العربية المتحدة'],
      cta: { label: 'احصل على الاتجاهات', href: CONTACT.mapUrl, external: true },
    },
    {
      id: 'phone',
      title: 'رقم الهاتف',
      lines: [CONTACT.phone],
      ltr: true,
      cta: { label: 'اتصل بنا', href: CONTACT.phoneHref },
    },
    {
      id: 'email',
      title: 'البريد الإلكتروني',
      lines: [CONTACT.email],
      ltr: true,
      cta: { label: 'راسلنا', href: `mailto:${CONTACT.email}` },
    },
  ],
}

export const FAQ = {
  eyebrow: 'الأسئلة الشائعة',
  title: 'كل ما تحتاج إلى معرفته *قبل أن تبدأ رحلتك*',
}

export const CLOSING = {
  image: '/contact/img12.webp',
  alt: 'ثلاثة من أعضاء مجتمعنا يتحاورون في ردهة هادئة ذات إضاءة دافئة',
  title: 'هل ترغب في معرفة *المزيد عنّا*؟',
  cta: { label: 'من نحن', href: '/about-us/' },
}
