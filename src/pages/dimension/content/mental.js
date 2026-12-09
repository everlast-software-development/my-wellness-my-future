/*
 * Copy for the Mental Wellness page — the content of the live site's
 * page (mywellnessmyfuture.com/mental-cognitive-wellness/), re-branded:
 * same facts, lists and photos; the template's leftovers (four "0 %"
 * bars with therapy labels, "Read More" links to "#") are dropped. The
 * live challenge cards name only the problem, so they have no answer.
 * `*…*` in a title = the italic accent.
 */

const IMG = '/mental'

export default {
  name: 'Mental Wellness',

  definition: {
    eyebrow: 'Definition & expanded focus',
    title: 'A mind that’s *clear and flexible*',
    lead: 'Mental wellness is your ability to think clearly, learn new things, concentrate, and stay mentally flexible.',
    text: 'Through brain fitness practices and cognitive renewal, you can strengthen your memory, clarity and long-term mental resilience. Our focus spans brain fitness training and neuroplasticity tools, digital detox and attention restoration, biofeedback for cognitive alignment, thought-pattern rewiring and cognitive therapy, and building memory, focus and mental endurance.',
    image: `${IMG}/img104.webp`,
    imageAlt: 'Emirati professionals in a calm, light-teal lounge, each working through a session on a tablet',
  },

  challenges: {
    eyebrow: 'Our challenges',
    title: 'Challenges & *potential impact*',
    text: 'Mental fatigue, monotony and emotional suppression are common cognitive wellness challenges, and over time they wear down your fulfillment at work.',
    items: [
      {
        title: 'Mood Instability',
        image: `${IMG}/img130.webp`,
        problem: 'Continuous mental strain without proper rest often leaves your concentration poor.',
      },
      {
        title: 'Burnout',
        image: `${IMG}/img131.webp`,
        problem: 'Stress, persistent anxiety and exhaustion often stem from poor time and task management.',
      },
      {
        title: 'Monotony',
        image: `${IMG}/img132.webp`,
        problem: 'Repetitive tasks often bring boredom, a lack of motivation and mental numbness.',
      },
      {
        title: 'Neglect',
        image: `${IMG}/img133.webp`,
        problem: 'Bottled-up emotions, and little confidence in speaking up, can lead to emotional strain at work.',
      },
      {
        title: 'Suppression',
        image: `${IMG}/img134.webp`,
        problem: 'Suppressed thoughts and inner tension can build up over time, and lead to emotional distress.',
      },
      {
        title: 'Rigidity',
        image: `${IMG}/img135.webp`,
        problem: 'Periods of organizational change can bring psychological resistance and a sense of lost control.',
      },
    ],
  },

  solutions: {
    eyebrow: 'Integrated health & healing',
    title: 'Solutions & *what it includes*',
    text: 'A personalized, science-based approach to mental clarity, focus and long-term cognitive resilience.',
    items: [
      {
        title: 'Focus Training',
        image: `${IMG}/img34.webp`,
        text: 'Programs that build your attention span, memory, decision-making and executive function, through practical exercises, mental stimulation tools and digital detox strategies.',
      },
      {
        title: 'Brain-Body Synchronization',
        image: `${IMG}/img35.webp`,
        text: 'Neurofeedback, meditation and guided visualization to regulate brainwave activity, reduce anxiety and improve your sleep, for sharp mental performance.',
      },
      {
        title: 'Mindset Coaching',
        image: `${IMG}/img105.webp`,
        text: 'Structured thought-reframing sessions that break limiting beliefs, self-doubt and mental fatigue. Ideal if you’re navigating high expectations or a leadership transition.',
      },
      {
        title: 'Resilience-Building Tools',
        image: `${IMG}/img106.webp`,
        text: 'Adapted stress-exposure training, breath-based resets and positive psychology techniques, to sharpen your adaptability, problem-solving and mental stamina under pressure.',
      },
      {
        title: 'Emotional-Cognitive Integration',
        image: `${IMG}/img38.webp`,
        text: 'Workshops and one-on-one support that link emotional awareness to mental clarity, so you respond instead of react, and decide with confidence.',
      },
      {
        title: 'Productivity Balance',
        image: `${IMG}/img39.webp`,
        text: 'Time- and energy-alignment practices that balance productivity with essential mental rest: workday rhythm planning, screen-time boundaries and structured recharge rituals.',
      },
    ],
  },

  outcomes: {
    eyebrow: 'Targeted outcomes',
    title: 'A clearer, *more focused you*',
    text: 'Mental wellness is a strategic necessity, not a luxury: it protects you from burnout, sharpens your performance and sustains long-term success.',
    items: [
      'Sharper focus, better memory and faster decisions in your daily work',
      'Sustainable mental energy and clarity, without constant exhaustion',
      'Stronger mental agility through deadlines, meetings and multitasking',
      'Greater resilience through career transitions and personal challenges',
      'Empowered problem-solving and conflict resolution, at work and at home',
      'A renewed sense of mental calm, cognitive confidence and career direction',
    ],
  },

  belief: {
    eyebrow: 'Our belief',
    quote: 'Your mind is your greatest asset. Clarity, flexibility and strength aren’t traits you’re born with: they’re skills to be nurtured and protected.',
    text: 'At My Wellness – My Future, we help Emirati professionals upgrade their cognitive function, with evidence-backed strategies tailored to the demands of modern life.',
    closing: 'Your wellness starts with a step, and lasts a lifetime.',
  },
}
