/*
 * Copy for the Social Wellness page — the content of the live site's
 * page (mywellnessmyfuture.com/social-wellness/), re-branded: same
 * facts, lists and photos; the template's leftovers (four "0 %" bars
 * with therapy labels, "Read More" links to "#") are dropped. The live
 * challenges name only the problem, so their cards have no answer.
 * `*…*` in a title = the italic accent.
 */

const IMG = '/social'

export default {
  name: 'Social Wellness',

  definition: {
    eyebrow: 'Definition & expanded focus',
    title: 'Connection, with a *sense of belonging*',
    lead: 'Social wellness is your ability to form meaningful relationships, keep a support system around you, and feel that you belong.',
    text: 'Authentic relationships and meaningful interaction strengthen both you and the people you work with. We focus on Emirati employee support groups and circles; communication and boundary-setting skills; deep listening, empathy and conflict resolution; safe spaces for connection and sharing; and building community through volunteering and shared values.',
    image: `${IMG}/img41.webp`,
    imageAlt: 'Emirati colleagues gathered in a relaxed circle, smiling and talking in a bright room',
  },

  challenges: {
    eyebrow: 'Our challenges',
    title: 'Challenges & *potential impact*',
    text: 'When social wellness declines, collaboration suffers, bringing isolation, miscommunication and a fractured workplace culture.',
    items: [
      {
        title: 'Disharmony',
        image: `${IMG}/img137.webp`,
        problem: 'Isolation and fading team spirit weaken collaboration and pull down morale across the workplace.',
      },
      {
        title: 'Teamwork Deficit',
        image: `${IMG}/img136.webp`,
        problem: 'Without effective teamwork, productivity drops and ideas turn into conflicts.',
      },
      {
        title: 'Alienation',
        image: `${IMG}/img138.webp`,
        problem: 'When you don’t feel connected to your workplace, loyalty quietly fades.',
      },
      {
        title: 'Discrimination',
        image: `${IMG}/img139.webp`,
        problem: 'Feeling excluded or treated unequally breeds low self-esteem and tension at work.',
      },
      {
        title: 'Detachment',
        image: `${IMG}/img141.webp`,
        problem: 'Rigid relationships and a cold workplace culture leave team members uncomfortable.',
      },
      {
        title: 'Siloing',
        image: `${IMG}/img140.webp`,
        problem: 'When departments work in isolation, without clear channels between them, miscommunication follows.',
      },
    ],
  },

  solutions: {
    eyebrow: 'Integrated health & healing',
    title: 'Solutions & *what it includes*',
    text: 'A structured path to stronger relationships and social confidence, rooted in cultural respect and personal empowerment.',
    items: [
      {
        title: 'Communication Coaching',
        image: `${IMG}/img40.webp`,
        text: 'Workshops and coaching in public speaking, active listening and assertive yet respectful expression: essential for meetings, teamwork and leadership.',
      },
      {
        title: 'Building Healthy Boundaries',
        image: `${IMG}/img42.webp`,
        text: 'Keep respectful limits in your professional and personal relationships, avoid emotional drain, and put your values first, without guilt or fear.',
      },
      {
        title: 'Confidence in Social Settings',
        image: `${IMG}/img43.webp`,
        text: 'Support for introverts, new professionals and anyone in a setting where they’re underrepresented, to speak up, advocate for themselves and engage confidently in public or group settings.',
      },
      {
        title: 'Relationship Health',
        image: `${IMG}/img44.webp`,
        text: 'Guided sessions and group discussions on strengthening family, colleague and friend relationships, with tools to handle misunderstandings and cultural dynamics gracefully.',
      },
      {
        title: 'Community Engagement',
        image: `${IMG}/img45.webp`,
        text: 'Safe circles and community initiatives where Emirati professionals connect, support each other and celebrate shared experiences, through volunteering, group wellness activities and mentorship.',
      },
      {
        title: 'Social Resilience in the Workplace',
        image: `${IMG}/img46.webp`,
        text: 'Practical strategies for team stress, gossip culture, criticism or isolation, so you stay grounded, supportive and professional without emotional overload.',
      },
    ],
  },

  outcomes: {
    eyebrow: 'Targeted outcomes',
    title: 'Stronger bonds, *a stronger you*',
    text: 'Strong social wellbeing builds confidence, collaboration and a deeper sense of belonging, all vital in today’s fast-moving workplaces.',
    items: [
      'Better communication skills and stronger relationships',
      'More self-confidence in group settings, panels and team discussions',
      'Healthy emotional boundaries, and less social anxiety or people-pleasing',
      'A stronger sense of connection, belonging and mutual respect at work',
      'Greater ease with social roles, cultural expectations and etiquette',
      'Long-term social resilience, collaboration and trust-building skills',
    ],
  },

  belief: {
    eyebrow: 'Our belief',
    quote: 'Healthy relationships aren’t a luxury. They’re a foundation for happiness and success.',
    text: 'In the UAE’s evolving professional landscape, social skills rooted in dignity, kindness and clarity are essential. At My Wellness – My Future, we help you connect, without losing yourself.',
    closing: 'Your wellness starts with a step, and lasts a lifetime.',
  },
}
