/*
 * Copy for the Quantum Wellness page — the content of the live site's
 * page (mywellnessmyfuture.com/spiritual-wellness/), re-branded: same
 * facts, lists and photos; the template's leftovers (four "0 %" bars
 * with therapy labels, "Read More" links to "#") are dropped. The live
 * challenges name only the problem, so the cards show no answer.
 * `*…*` in a title = the italic accent.
 */

const IMG = '/quantum'

export default {
  name: 'Quantum Wellness',

  definition: {
    eyebrow: 'Definition & expanded focus',
    title: 'Peace, purpose and *inner alignment*',
    lead: 'Quantum wellness, sometimes called spiritual wellness, invites you to connect with your inner truth, and to grow peace, purpose and alignment beyond the demands of the day.',
    text: 'It’s about finding meaning, purpose and harmony in life, and it isn’t limited to religion: it covers every form of inner connection and alignment. In practice that means reflection and soul-alignment coaching; meditation, breathwork and reflective rituals; exploring your beliefs, values and life path; nature-based practices for grounding and renewal; and sacred self-care with techniques for inner peace.',
    image: `${IMG}/img142.webp`,
    imageAlt: 'Two Emirati professionals sitting side by side, eyes closed, in a quiet moment of reflection',
  },

  challenges: {
    eyebrow: 'Our challenges',
    title: 'Challenges & *potential impact*',
    text: 'Without quantum wellness, people can lose sight of their purpose, and stress, disconnection and shallow decision-making follow.',
    items: [
      {
        title: 'Disconnection',
        image: `${IMG}/img144.webp`,
        problem: 'Lost motivation often comes from feeling cut off from the deeper value of your work.',
      },
      {
        title: 'Material Overload',
        image: `${IMG}/img143.webp`,
        problem: 'Chronic stress, anxiety and a lack of inner peace weigh heavily on emotional well-being.',
      },
      {
        title: 'Superficiality',
        image: `${IMG}/img145.webp`,
        problem: 'Narrow ethical reflection and weak insight limit the quality of decisions at work.',
      },
      {
        title: 'Faith Detachment',
        image: `${IMG}/img146.webp`,
        problem: 'Inner loss and existential anxiety can leave you feeling unanchored and emotionally drained.',
      },
      {
        title: 'Civic Inactivity',
        image: `${IMG}/img147.webp`,
        problem: 'A weak sense of social responsibility shrinks the organization’s positive impact on the community.',
      },
      {
        title: 'Belief Intolerance',
        image: `${IMG}/img148.webp`,
        problem: 'When beliefs aren’t respected at work, people can end up feeling excluded and unseen.',
      },
    ],
  },

  solutions: {
    eyebrow: 'Integrated health & healing',
    title: 'Solutions & *what it includes*',
    text: 'A respectful, culturally rooted journey toward meaning, fulfillment and inner harmony.',
    items: [
      {
        title: 'Soul Alignment',
        image: `${IMG}/img56.webp`,
        text: 'Guided coaching to reconnect with your higher purpose, find meaningful direction in life and work, and align your decisions with your personal values.',
      },
      {
        title: 'Faith-Based Reflection',
        image: `${IMG}/img57.webp`,
        text: 'Islamic principles of gratitude (shukr), intention (niyyah) and reflection (tafakkur), to grow contentment, humility and emotional strength through life’s transitions.',
      },
      {
        title: 'Breathwork & Prayer',
        image: `${IMG}/img58.webp`,
        text: 'Simple, peaceful practices through the day, like mindful breathing, dhikr-inspired meditation and intentional prayer pauses, to calm the nervous system and open the heart.',
      },
      {
        title: 'Nature, Stillness & Disconnection',
        image: `${IMG}/img59.webp`,
        text: 'A digital detox and time in nature, such as beach walks, garden time or desert retreats, to find your natural rhythm again, away from urban stress.',
      },
      {
        title: 'Personal Values & Life Compass',
        image: `${IMG}/img60.webp`,
        text: 'Workshops and journaling tools to clarify your values, priorities and legacy, including how to live with integrity while honoring faith, family and self.',
      },
      {
        title: 'Soulful Sacred Rituals',
        image: `${IMG}/img61.webp`,
        text: 'Practices that nurture body and soul together, like aromatic baths, hijama, journaling with supplication, or simply making room for silence and reflection in a busy life.',
      },
    ],
  },

  outcomes: {
    eyebrow: 'Targeted outcomes',
    title: 'A calmer, *more grounded you*',
    text: 'Inner strength fuels long-term success, anchoring you in clarity, faith and inner peace.',
    items: [
      'A deeper sense of purpose, identity and direction, aligned with faith',
      'Inner peace and emotional clarity through life or career transitions',
      'A stronger connection to Allah (SWT) through daily reflection and intentional living',
      'Less restlessness, anxiety and burnout, through inner grounding',
      'Balanced living between career, family and personal growth',
      'Lasting inspiration, resilience and optimism, in work and in life',
    ],
  },

  belief: {
    eyebrow: 'Our belief',
    quote: 'The soul isn’t separate from success. It’s the source of it.',
    text: 'In a society rooted in values, heritage and divine purpose, we help Emirati professionals strengthen their inner core, so they can rise with grace, impact and peace.',
    closing: 'Quantum wellness isn’t about perfection. It’s about connection.',
  },
}
