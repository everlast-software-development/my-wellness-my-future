/*
 * Copy for the Occupational Wellness page — the content of the live site's
 * page (mywellnessmyfuture.com/occupational-wellness/), re-branded: same
 * facts, lists and photos; the template's leftovers (four "0 %" bars
 * with therapy labels, "Read More" links to "#", the cut-off challenges
 * intro) are dropped or mended, and the women-only wording is made
 * neutral. The live challenge cards name only the problem, with no
 * proposed fix, so they carry no `answer`.
 * `*…*` in a title = the italic accent.
 */

const IMG = '/occupational'

export default {
  name: 'Occupational Wellness',

  definition: {
    eyebrow: 'Definition & expanded focus',
    title: 'Work with *purpose*',
    lead: 'Occupational wellness is the satisfaction, achievement and purpose you find in your work and your daily responsibilities.',
    text: 'When purpose lines up with performance and your growth is supported, you thrive in a role that feeds your ambition. We focus on aligning your career with your purpose, leadership training, work-life balance and time-and-energy management, career coaching and transition support, fulfillment in caregiving roles or professional ambitions, and support for entrepreneurs building their own businesses.',
    image: `${IMG}/img63.webp`,
    imageAlt: 'A professional working calmly at her desk, reviewing papers beside a laptop',
  },

  challenges: {
    eyebrow: 'Our challenges',
    title: 'Challenges & *potential impact*',
    text: 'These challenges weigh on employees and organizations alike. Without purposeful development and balance, professionals risk burnout and a loss of long-term fulfillment.',
    items: [
      {
        title: 'Career Stagnation',
        image: `${IMG}/img149.webp`,
        problem: 'Repetitive tasks and too few chances to grow often bring productivity down.',
      },
      {
        title: 'Stagnant',
        image: `${IMG}/img150.webp`,
        problem: 'An uninspiring, traditional work environment stifles creativity and holds back innovation.',
      },
      {
        title: 'Underperformance',
        image: `${IMG}/img152.webp`,
        problem: 'When tasks don’t match your skills or interests, passion slowly fades.',
      },
      {
        title: 'Outdated Skills',
        image: `${IMG}/img151.webp`,
        problem: 'Limited training leaves skills behind the times, and holds back the organization’s growth.',
      },
      {
        title: 'Estrangement',
        image: `${IMG}/img153.webp`,
        problem: 'Poor work-life balance leads to burnout and weakens family connections.',
      },
      {
        title: 'Backlog',
        image: `${IMG}/img154.webp`,
        problem: 'Resistance to organizational improvement leaves a weak culture of development.',
      },
    ],
  },

  solutions: {
    eyebrow: 'An integrated approach',
    title: 'Solutions & *what it includes*',
    text: 'A personalized strategy for career satisfaction, leadership confidence and holistic work-life harmony.',
    items: [
      {
        title: 'Purpose Coaching',
        image: `${IMG}/img62.webp`,
        text: 'Guided sessions to discover or reconnect with your career goals, align them with your values and shape a meaningful professional journey, whether you work in government or run your own venture.',
      },
      {
        title: 'Communication Development',
        image: `${IMG}/img64.webp`,
        text: 'Practical coaching in leadership presence, emotional intelligence, public speaking and professional influence, especially as you grow into decision-making and visionary roles.',
      },
      {
        title: 'Work-Life Integration Tools',
        image: `${IMG}/img65.webp`,
        text: 'Strategies to manage your time, energy and boundaries between work, family and self, with culturally respectful tips for honoring your responsibilities at home while keeping your professional excellence.',
      },
      {
        title: 'Fulfillment',
        image: `${IMG}/img66.webp`,
        text: 'Finding personal value and confidence in your role, whether you’re caregiving, managing teams, studying or leading, with tools to reduce burnout and bring more joy to everyday tasks.',
      },
      {
        title: 'Career Transitions',
        image: `${IMG}/img67.webp`,
        text: 'Support through promotions, career changes or a return to work after time off, such as parental leave: confidence-building, resume support and career path planning for long-term growth.',
      },
      {
        title: 'Entrepreneurial Empowerment',
        image: `${IMG}/img68.webp`,
        text: 'Specialized guidance for Emirati founders starting or expanding their own businesses, including mindset support, wellness planning and stress management.',
      },
    ],
  },

  outcomes: {
    eyebrow: 'Targeted outcomes',
    title: 'Rise, *without compromise*',
    text: 'We help Emirati professionals advance their careers without compromising their values, their balance or their inner peace.',
    items: [
      'Clearer long-term career goals, and a stronger sense of calling',
      'More confidence in leadership, teamwork and daily communication',
      'Better balance between ambition, faith, family and well-being',
      'Less work-related stress, mental exhaustion and emotional overwhelm',
      'Renewed energy and motivation, for daily tasks and the long-term vision',
      'Empowered growth as a leader and a change-maker in society',
    ],
  },

  belief: {
    eyebrow: 'Our belief',
    quote: 'Your work is more than a job. It’s a reflection of your inner gifts, your identity and your dreams.',
    text: 'In the UAE’s evolving professional landscape, Emirati professionals deserve work that fuels their purpose and respects their wellness. We help you rise in your career while staying grounded in your values.',
    closing: 'Your wellness starts with a step, and lasts a lifetime.',
  },
}
