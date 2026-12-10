/*
 * Arabic copy for "Programs & Services" (same shape as
 * servicesContent.en.js). Ids, images, icons and positions come from the
 * English file.
 */
import { SERVICES as EN } from './servicesContent.en.js'

const TEXT = {
  biofit: {
    title: 'برامج My BioFit للعافية',
    text:
      'برنامجنا الرائد My BioFit رحلة منظّمة عبر مراحل مختلفة من العافية، صُمّمت كل مرحلة منها لتلبّي احتياجات الإماراتيين المختلفة، وتناسب جداولهم وأهدافهم في العافية.',
  },
  preventive: {
    title: 'خدمات الصحة الوقائية',
    text:
      'الوقاية هي أساس العافية مدى الحياة. نقدّم فحوصات مبكرة وتقييمات شخصية للمخاطر تمكّن الإماراتيين من استباق أي مشكلات صحية محتملة.',
  },
  regenerative: {
    title: 'الخدمات التجديدية والتجميلية',
    text:
      'نمزج العلم بالشفاء الطبيعي لندعم الجمال والوظائف الحيوية والصحة على المدى الطويل. نهجنا لا يقوم على إخفاء العمر، بل على أن تتقدّم في العمر برشاقة وحيوية.',
  },
  membership: {
    title: 'باقات عضوية العافية',
    text:
      'باقات مصمّمة للموظفين الإماراتيين، تساعدهم على استعادة طاقتهم، وأن يصبحوا أفضل نسخة من أنفسهم، وأن يزدهروا بعافية تدوم.',
  },
}

export const SERVICES = EN.map((s) => ({ ...s, ...TEXT[s.id] }))
