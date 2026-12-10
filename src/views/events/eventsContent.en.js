/*
 * Copy for the Events & Campaigns page — the content of the live site's
 * page (mywellnessmyfuture.com/events-campaigns/), re-branded: typos
 * fixed, the old template's leftovers ("Unwind Resilience Program", a
 * "View All Training" button to "#") dropped, same facts.
 * `*…*` in a title = the accent.
 */

export const PAGE_HEAD = {
  title: 'Events & Campaigns',
  crumbs: [
    { label: 'Home', href: '/' },
    { label: 'Events & Campaigns' }, // current page
  ],
}

export const EVENTS = {
  eyebrow: 'Training & development',
  title: 'Awareness *events*',
  text: 'Monthly initiatives that shine a light on the health issues Emirati employees face, and give you the tools to act on them.',
  kicker: 'Monthly awareness event',
  items: [
    {
      id: 'hormone-wellness',
      title: 'Hormone Wellness',
      text: 'Learn how your hormones shape your daily energy, mood and productivity, and how to keep them in balance.',
      highlights: [
        'Expert talks',
        'Self-assessment tools',
        'Practical tips for balance through lifestyle, nutrition and stress management',
      ],
      image: '/events/img90.webp',
      alt: 'An expert presenting a hormonal health session to a group of Emirati employees',
    },
    {
      id: 'mental-health',
      title: 'Mental Health',
      text: 'Build mental clarity, emotional balance and resilience at work, so you can manage stress, avoid burnout and grow a healthier mindset.',
      highlights: ['Guided discussions', 'Expert-led workshops', 'Mindfulness practices'],
      image: '/events/img91.webp',
      alt: 'Emirati employees listening attentively during a mental health workshop',
    },
    {
      id: 'back-to-practice',
      title: 'Back to Practice',
      text: 'Ease back into your work routine after holidays, leave or an extended break, with a check on how you’re really doing.',
      highlights: [
        'Screenings for stress, sleep quality, vitamin levels and overall vitality',
        'Personalized strategies to boost your focus, immunity and energy at work',
      ],
      image: '/events/img60.webp',
      alt: 'A group of Emirati employees taking notes together in a relaxed setting',
    },
  ],
}

export const CAMPAIGNS = {
  eyebrow: 'Free check-ups',
  title: 'Free *check-up* campaigns',
  text: 'Screenings brought to your workplace at no cost, at the moments in the year when they matter most.',
  items: [
    {
      id: 'ramadan-wellness-screening',
      eyebrow: 'Screening',
      title: 'Ramadan Wellness Screening',
      text: 'Held during the holy month to help you keep your vitality, metabolic balance and immune strength while you fast.',
      checks: [
        'Blood sugar level checks',
        'Practical guidance on sustaining your energy',
        'Accessible, impactful care',
      ],
    },
    {
      id: 'back-to-work-health-check',
      eyebrow: 'Work experience',
      title: 'Back-to-Work Health Check',
      text: 'A structured wellness check for professionals returning to their routine after time away.',
      checks: [
        'Comprehensive health screenings',
        'Recovery guidance to restore your energy and support your immune function',
        'Support to sharpen your focus in high-performance settings',
      ],
    },
    {
      id: 'preventive-health-days',
      eyebrow: 'Health days',
      title: 'Preventive Health Days',
      text: 'Dedicated days of proactive screening and early detection, in a supportive, accessible format.',
      checks: [
        'Identifies potential health risks early',
        'Encourages a culture of prevention',
        'Encourages regular check-ups within the workplace',
      ],
    },
  ],
}

export const CLOSING = {
  eyebrow: 'Our belief',
  quote: 'Wellness is not a destination. It’s a commitment to honor our bodies, minds and communities, every day.',
  line: 'Your wellness starts with a step, and lasts a lifetime.',
  cta: { label: 'Book a consultation', href: '#contact' },
  link: { label: 'Explore our programs', href: '/programs-services/' },
}
