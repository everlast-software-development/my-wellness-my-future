/*
 * Arabic copy for the "who we are" chapters (same shape as
 * approachContent.en.jsx). Images and icons come from the English file.
 */

import * as en from './approachContent.en.jsx'

export const INTRO = {
  eyebrow: 'فلسفتنا',
  // headline lines; words wrapped in * carry the accent colour
  title: ['*حياةٌ* أكثر صحة', 'تبدأ', '*منك أنت.*'],
  text:
    'إنها أكثر من مجرد مبادرة صحية؛ إنها مجتمع متنامٍ يلتزم بتمكين الموظفين الإماراتيين من الإمساك بزمام رفاههم الجسدي والعاطفي والذهني.',
  image: en.INTRO.image,
  goalsTitle: 'أهدافنا',
  goals: [
    { text: 'تعزيز الصحة الوقائية والعافية', icon: en.INTRO.goals[0].icon },
    { text: 'العافية لتمكين الإماراتيين', icon: en.INTRO.goals[1].icon },
    { text: 'احتضان الجمال الطبيعي الشمولي', icon: en.INTRO.goals[2].icon },
    { text: 'مساحة آمنة للنمو', icon: en.INTRO.goals[3].icon },
  ],
}

export const MISSION = {
  eyebrow: 'رسالتنا',
  title: 'العافية في كل مرحلة من مراحل الحياة، تسترشد بأهدافك ورفاهك.',
}

export const VISION = {
  eyebrow: 'رؤيتنا',
  title: 'عالمٌ يعيش فيه كل موظف إماراتي في انسجام بين الجسد والعقل والروح.',
}

export const PROMISE = {
  eyebrow: 'وعدنا',
  title: 'نمنح أنفسنا الوقت لنفهم ما يهمّك، ونكبر معك.',
  image: en.PROMISE.image,
  closing: 'صحتك تبدأ بخطوة، *وتدوم مدى الحياة.*',
}
