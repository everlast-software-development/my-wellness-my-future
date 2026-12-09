/*
 * Copy for the Programs & Services page — the content of the live site's
 * page (mywellnessmyfuture.com/programs-services/), re-voiced for the new
 * brand: same services, lists, tiers and stages, tighter wording.
 * `*…*` in a title = the italic accent.
 */

import { MonitorSmartphone, UserRound } from 'lucide-react'

export const PAGE_HEAD = {
  title: 'Programs & Services',
  crumbs: [
    { label: 'Home', href: '/' },
    { label: 'Programs & Services' }, // current page
  ],
}

export const INTRO = {
  eyebrow: 'Programs & Services',
  title: 'My Wellness – My *Future*',
  text:
    'Whether you’re looking for renewal, support, prevention or a deeper transformation, every program here is curated for you: science-based, compassionate, and designed to improve life from the inside out. We believe in a future where wellness is proactive, personalized and deeply empowering.',
  image: '/programs/img18.webp',
  stat: {
    value: 91,
    suffix: '%',
    label: 'Recovery rate',
    text: 'of employees report significant emotional & physical improvement.',
  },
  formats: [
    {
      title: 'Individual Consultation',
      text: 'Personalized one-on-one sessions focused on healing, growth and emotional well-being.',
      icon: UserRound,
    },
    {
      title: 'Online Sessions',
      text: 'Guided sessions from wherever you are, to improve communication, rebuild trust and strengthen emotional connection.',
      icon: MonitorSmartphone,
    },
  ],
}

export const SERVICES = {
  eyebrow: 'Our Services',
  title: 'Services designed for *Emirati employees*',
  text: 'Programs for physical & mental wellness that help employees feel better, and work better.',
  items: [
    {
      id: 'preventive',
      title: 'Preventive Health Services',
      image: '/services/Preventive.webp',
      lead: 'Prevention is the foundation of lifelong wellness.',
      text: 'Early screening and personalized risk assessments help you stay ahead of potential health issues, long before they become problems.',
      listLabel: 'Services include',
      list: [
        'Annual full-body checkups',
        'Women’s hormonal panels',
        'Nutrient and mineral profiling',
        'Cancer screening (breast, cervical, skin)',
        'Immune function testing',
        'Lifestyle risk assessments (diabetes, PCOS, cardiovascular health)',
      ],
      note: 'Every result becomes a tailored prevention plan for your sleep, stress, nutrition, physical activity and detox routines.',
    },
    {
      id: 'mental-health',
      title: 'Mental Health Support',
      image: '/about/mission/mission.webp',
      lead: 'Care that restores your emotional balance.',
      text: 'Compassionate support to address burnout, rebuild resilience and rediscover your inner calm.',
      listLabel: 'Support options include',
      list: [
        'One-on-one therapy and coaching',
        'Group support circles (grief, anxiety, body image)',
        'Stress resilience workshops',
        'Mindfulness and cognitive behavioral therapy (CBT)',
        'Guided meditation and breathing sessions',
        'Trauma-informed care for life transitions and emotional fatigue',
      ],
      note: 'Delivered by licensed psychologists, women’s counselors and certified wellness coaches: non-judgmental, and culturally sensitive.',
    },
    {
      id: 'regenerative',
      title: 'Regenerative & Aesthetic Services',
      image: '/services/regen.webp',
      lead: 'Not hiding age: aging gracefully, and vibrantly.',
      text: 'We blend science and natural healing to support beauty, function and long-term health.',
      listLabel: 'Available therapies include',
      list: [
        'Stem cell therapy for skin, joints and tissue repair',
        'PRP for facial rejuvenation and hair restoration',
        'Exosome therapy for skin glow and collagen',
        'Bioidentical hormone replacement',
        'Body sculpting: EMS, cryolipolysis, lymphatic drainage',
        'Laser resurfacing, pigmentation and wrinkle treatments',
        'Natural, filler-free facial lifting protocols',
      ],
      note: 'All aesthetic services are performed under medical supervision.',
    },
  ],
}

export const BIOFIT = {
  id: 'biofit',
  eyebrow: 'Our flagship program',
  title: 'My BioFit *Wellness Programs*',
  text:
    'A structured journey through the stages of wellness, combining nutrition, regenerative treatments, stress management and physical optimization, guided by diagnostics and therapeutic care.',
  image: '/programs/img20.webp',
  stages: [
    {
      months: '3',
      unit: 'months',
      title: 'Reset',
      text: 'Short-term revitalization: boost your energy, reboot your metabolism and clear mental fog.',
    },
    {
      months: '6',
      unit: 'months',
      title: 'Transformation',
      text: 'Deeper physical and mental renewal, with intensive wellness coaching.',
    },
    {
      months: '9',
      unit: 'months',
      title: 'Wellness Plan',
      text: 'Long-term lifestyle change and full-body healing, including cellular nutrition.',
    },
    {
      months: '1',
      unit: 'year',
      title: 'The Experience',
      text: 'Our most in-depth journey, with private consultations throughout.',
    },
  ],
}

export const MEMBERSHIP = {
  id: 'membership',
  eyebrow: 'Wellness Membership Packages',
  title: 'Three ways to *belong*',
  text: 'Three packages designed for employees. Choose the plan that fits your wellness journey.',
  cta: { label: 'Join us', href: '/#membership' },
  tiers: [
    {
      name: 'Free',
      ideal: 'General community members',
      benefits: ['Free weekly newsletter', 'Selected awareness events'],
    },
    {
      name: 'Premium',
      ideal: 'Active members',
      benefits: ['All free benefits', 'Discounts on checkups and wellness treatments'],
      featured: true,
    },
    {
      name: 'VIP',
      ideal: 'Influencers & premium services',
      benefits: ['Direct consultation with wellness experts', 'A welcome gift or wellness box'],
    },
  ],
}
