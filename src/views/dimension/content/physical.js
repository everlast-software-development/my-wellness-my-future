/*
 * Copy for the Physical Wellness page — the content of the live site's
 * page (mywellnessmyfuture.com/physical-wellness/), re-branded: same
 * facts, lists and photos; the template's leftovers (four "0 %" bars
 * with therapy labels, "Read More" links to "#") are dropped, and each
 * challenge is split into the problem and our answer to it.
 * `*…*` in a title = the italic accent.
 */

const IMG = '/physical'

export default {
  name: 'Physical Wellness',

  definition: {
    eyebrow: 'Definition & expanded focus',
    title: 'Your body, at its *best function*',
    lead: 'Physical wellness is the best functioning of your body, and the intentional daily habits that keep your energy, vitality and long-term health going.',
    text: 'It’s the foundation for good health and high performance: more than being free of illness, it means feeling energized, strong and confident in your body every day. Everyone’s biology, life stage and lifestyle are different, so we build individual care plans, grounded in science and in compassion.',
    image: `${IMG}/img108.webp`,
    imageAlt: 'A specialist talking a client through her results on a tablet',
  },

  challenges: {
    eyebrow: 'Our challenges',
    title: 'Challenges & *potential impact*',
    text: 'Part of a national effort to support Emirati professionals, and to make the workplace a thriving, health-conscious one.',
    items: [
      {
        title: 'Prolonged Sitting',
        image: `${IMG}/img109.webp`,
        problem: 'Hours in a chair bring lower back pain and stiffness, and take a toll on comfort and productivity.',
        answer: 'Awareness sessions on posture and the risks of a sedentary day.',
      },
      {
        title: 'Sedentariness',
        image: `${IMG}/img110.webp`,
        problem: 'Too little movement through the workday leads to poor circulation and weight gain.',
        answer: '“Move Every Hour”: an in-office activity program for better blood flow and a healthy weight.',
      },
      {
        title: 'Slouching',
        image: `${IMG}/img115.webp`,
        problem: 'Poor sitting habits and long-term bad posture bring spine curvature, headaches and muscle fatigue.',
        answer: 'Ergonomic posture correction, with one-to-one consultations.',
      },
      {
        title: 'Screen Time',
        image: `${IMG}/img112.webp`,
        problem: 'Long hours on screens, with poor ergonomics, strain the eyes and stiffen the neck and shoulders.',
        answer: 'Workshops on caring for your body and your eyes.',
      },
      {
        title: 'Work Fatigue',
        image: `${IMG}/img113.webp`,
        problem: 'Prolonged fatigue and stress disrupt sleep and wear down physical performance.',
        answer: 'Relaxation sessions, and healthy daily routines.',
      },
      {
        title: 'Office Inactivity',
        image: `${IMG}/img114.webp`,
        problem: 'Little cardio or muscle activity lowers energy and raises long-term health risks.',
        answer: 'Daily in-office activity challenges for heart health and muscle strength.',
      },
    ],
  },

  solutions: {
    eyebrow: 'Integrated health & healing',
    title: 'Solutions & *what it includes*',
    text: 'A comprehensive, personalized approach to wellness and regenerative health.',
    items: [
      {
        title: 'Functional Diagnostics',
        image: `${IMG}/img116.webp`,
        text: 'Full-body assessments: hormone levels, nutrient deficiencies, inflammatory markers, gut microbiome, insulin sensitivity and metabolic rate.',
      },
      {
        title: 'Bio-individual Nutrition Therapy',
        image: `${IMG}/img117.webp`,
        text: 'Food as medicine: meal plans built on your metabolic needs, allergies and gut health, with plant-based, Mediterranean or anti-inflammatory options.',
      },
      {
        title: 'Therapeutic Exercise Programs',
        image: `${IMG}/img23.webp`,
        text: 'Movement for your goals: strength and resistance training, yoga for hormonal balance, mobility rehab, pelvic floor strengthening and lymphatic drainage movement.',
      },
      {
        title: 'Cellular & Regenerative Therapies',
        image: `${IMG}/img24.webp`,
        text: 'IV infusions (B12, vitamin C, NAD+), ozone and oxygen treatment, cryotherapy, and PRP or stem-cell regenerative support when clinically appropriate.',
      },
      {
        title: 'Recovery & Lifestyle Optimization',
        image: `${IMG}/img25.webp`,
        text: 'Sleep coaching, stress-recovery rituals, syncing with your daily rhythm (circadian or menstrual cycle), breathing techniques and posture education.',
      },
      {
        title: 'Body Composition',
        image: `${IMG}/img26.webp`,
        text: 'Regular fat, muscle and bone analysis on medical-grade equipment, plus care for spine health, chronic tension and posture, to relieve pain and prevent injury.',
      },
    ],
  },

  outcomes: {
    eyebrow: 'Targeted outcomes',
    title: 'A healthier, *stronger you*',
    text: 'What the program works toward, starting with more energy and a better mood.',
    items: [
      'Revitalized energy and improved mood',
      'Weight and shape balance, without restrictive dieting',
      'Enhanced detoxification, immunity and cellular function',
      'Reduced inflammation, brain fog and PMS symptoms',
      'Stronger bones, joints and cardiovascular health',
      'Long-term disease prevention and healthy aging',
    ],
  },

  belief: {
    eyebrow: 'Our belief',
    quote: 'Your body isn’t something to be fixed. It’s a capable, intelligent system, to be listened to and supported.',
    text: 'When you align with what your body really needs, through diagnostic clarity and gentle, sustainable methods, healing becomes possible. Our role is to educate, empower and elevate your physical health, so you feel at home in your body again.',
    closing: 'Your wellness starts with a step, and lasts a lifetime.',
  },
}
