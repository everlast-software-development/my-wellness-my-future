/*
 * Copy for the Cultural Wellness page — the content of the live site's
 * page (mywellnessmyfuture.com/cultural-wellness/), re-branded: same
 * facts, lists and photos; the template's leftovers (four "0 %" bars
 * with therapy labels, "Read More" links to "#", a "Slouching" card and
 * screen-strain copy carried over from Physical) are dropped. The live
 * challenge cards name only the problem, so none carries an answer.
 * `*…*` in a title = the italic accent.
 */

const IMG = '/cultural'

export default {
  name: 'Cultural Wellness',

  definition: {
    eyebrow: 'Definition & expanded focus',
    title: 'Your heritage, *your wellbeing*',
    lead: 'Cultural wellness means honoring your identity, traditions and values, while celebrating and respecting diversity.',
    text: 'When Emirati professionals celebrate their heritage and the diversity around them, they grow in pride, belonging and purpose. It spans cultural storytelling and heritage exploration, respect for diversity and inclusive spaces, traditional wellness practices from many cultures, and self-expression through fashion, food and rituals, all building a strong cultural identity that supports pride and belonging.',
    image: `${IMG}/img48.webp`,
    imageAlt: 'Emirati men and women in kandura and abaya talking together in a traditional courtyard',
  },

  challenges: {
    eyebrow: 'Our challenges',
    title: 'Challenges & *potential impact*',
    text: 'Overlooking cultural diversity at work breeds tension and lowers loyalty. Embracing diversity and heritage builds trust, pride and a more harmonious workplace.',
    items: [
      {
        title: 'Feeling Excluded',
        image: `${IMG}/img173.webp`,
        problem: 'When cultural diversity among colleagues is ignored, people feel left out and lose their sense of belonging.',
      },
      {
        title: 'Low Commitment',
        image: `${IMG}/img174.webp`,
        problem: 'With no space for cultural expression, the emotional connection to work weakens and people drift apart.',
      },
      {
        title: 'Social Tension',
        image: `${IMG}/img175.webp`,
        problem: 'Unacknowledged cultural differences create friction between colleagues, raising tension and lowering loyalty.',
      },
      {
        title: 'Loss of Trust',
        image: `${IMG}/img177.webp`,
        problem: 'Bias in hiring or evaluation erodes trust in the institution and drives up employee turnover.',
      },
      {
        title: 'Undervalued Backgrounds',
        image: `${IMG}/img178.webp`,
        problem: 'When diverse backgrounds go unappreciated, people’s sense of self-worth suffers.',
      },
    ],
  },

  solutions: {
    eyebrow: 'Integrated health & healing',
    title: 'Solutions & *what it includes*',
    text: 'A culturally affirming journey that celebrates traditions, respects diversity and builds connected communities.',
    items: [
      {
        title: 'Heritage & Identity Exploration',
        image: `${IMG}/img49.webp`,
        text: 'Workshops and journaling prompts to reconnect with your cultural roots, understand your own story, and take pride in your family, tribal and national history.',
      },
      {
        title: 'Cultural Storytelling & Expression',
        image: `${IMG}/img50.webp`,
        text: 'Space to express who you are through poetry, language, attire, food and family rituals, sharing and preserving traditions while inspiring others.',
      },
      {
        title: 'Traditional Wellness Practices',
        image: `${IMG}/img51.webp`,
        text: 'Reviving Emirati and Arab wellness traditions, such as henna, hijama, herbal remedies, incense therapy, hammam rituals and ancestral healing foods, to honor both body and lineage.',
      },
      {
        title: 'Creative & Cultural Engagement',
        image: `${IMG}/img52.webp`,
        text: 'Cultural arts, from calligraphy and embroidery to music, literature and crafts, as tools for self-expression, stress relief and cultural preservation.',
      },
      {
        title: 'Respect for Diversity',
        image: `${IMG}/img53.webp`,
        text: 'Programs that grow empathy, curiosity and respect for other cultures, religions and lifestyles, while strengthening confidence and pride in your own values and beliefs.',
      },
      {
        title: 'Intercultural Dialogue',
        image: `${IMG}/img54.webp`,
        text: 'Community exchange, intergenerational mentorship and cross-cultural understanding, building bridges between modern Emirati identity and global citizenship.',
      },
    ],
  },

  outcomes: {
    eyebrow: 'Targeted outcomes',
    title: 'Rooted in heritage, *open to all*',
    text: 'We honor Emirati heritage, and help you express it with confidence in today’s global world.',
    items: [
      'Stronger pride in national identity, heritage and family history',
      'Greater emotional resilience, through cultural grounding and storytelling',
      'Closer connection to ancestral wellness practices and personal traditions',
      'A confident voice, expressed through clothing, rituals and language',
      'Stronger bonds across generations and community networks',
      'A deeper sense of belonging, purpose and contribution in a diverse world',
    ],
  },

  belief: {
    eyebrow: 'Our belief',
    quote: 'Culture isn’t just where you come from. It’s who you’re becoming.',
    text: 'For Emirati professionals in a modern world, cultural wellness means holding firmly to your roots while reaching forward with confidence. We nurture a safe space where tradition and innovation walk side by side.',
    closing: 'Your wellness starts with a step, and lasts a lifetime.',
  },
}
