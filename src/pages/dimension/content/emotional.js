/*
 * Copy for the Emotional Wellness page — the content of the live site's
 * page (mywellnessmyfuture.com/emotional-wellness/), re-branded: same
 * facts, lists and photos; the template's leftovers (four "0 %" bars
 * with therapy labels, "Read More" links to "#") are dropped. The live
 * challenge cards name only the problem, so the cards show no answer.
 * `*…*` in a title = the italic accent.
 */

const IMG = '/emotional'

export default {
  name: 'Emotional Wellness',

  definition: {
    eyebrow: 'Definition & expanded focus',
    title: 'Honor every feeling, *don’t bury it*',
    lead: 'Emotional wellness means honoring every feeling instead of suppressing it, and building resilience through self-awareness, kind self-talk and healthy release.',
    text: 'It’s the ability to move through life with resilience, self-compassion and emotional awareness. It isn’t about being “happy all the time”: it’s about feeling your emotions fully, and knowing how to process them in healthy, empowering ways. For many Emirati professionals, that means balancing cultural expectations, family roles and personal goals, while still hearing the quiet inner voice that deserves attention. Our focus: emotional literacy and expression; self-esteem, body image and inner-dialogue coaching; guided journaling, mirror work and emotional detox; support circles for grief, heartbreak and trauma recovery; and stress-management and resilience techniques.',
    image: `${IMG}/img27.webp`,
    imageAlt: 'Two Emirati colleagues in a calm, light office, talking openly with each other',
  },

  challenges: {
    eyebrow: 'Our challenges',
    title: 'Challenges & *potential impact*',
    text: 'Everyday workplace stressors, from anxiety and isolation to mental overload and burnout, can quietly wear down your emotional well-being and your productivity.',
    items: [
      {
        title: 'Work Pressure',
        image: `${IMG}/img124.webp`,
        problem: 'Long stretches of psychological stress at work often leave anxiety and emotional fatigue behind.',
      },
      {
        title: 'Social Isolation',
        image: `${IMG}/img125.webp`,
        problem: 'Loneliness and a missing sense of belonging drag down morale and engagement.',
      },
      {
        title: 'Lack of Motivation',
        image: `${IMG}/img126.webp`,
        problem: 'Low morale and disengagement cut into productivity and strain the whole team.',
      },
      {
        title: 'Burnout Risk',
        image: `${IMG}/img127.webp`,
        problem: 'Stress, less time with family and disturbed sleep are common signs of a work-life balance that’s slipping.',
      },
      {
        title: 'Mental Overload',
        image: `${IMG}/img128.webp`,
        problem: 'Mental exhaustion, forgetfulness and poor focus can seriously dent productivity.',
      },
      {
        title: 'Emotional Suppression',
        image: `${IMG}/img129.webp`,
        problem: 'Holding feelings in can surface as sudden outbursts and mood swings, affecting both you and the people around you.',
      },
    ],
  },

  solutions: {
    eyebrow: 'Integrated health & healing',
    title: 'Solutions & *what it includes*',
    text: 'A structured, confidential and personalized emotional wellness strategy for the Emirati professional.',
    items: [
      {
        title: 'Emotional & Self-Awareness',
        image: `${IMG}/img103.webp`,
        text: 'Guided sessions to help you recognize your emotions, thoughts and behavior patterns, building the self-awareness behind better decisions and stronger performance at work.',
      },
      {
        title: 'Stress Regulation Tools',
        image: `${IMG}/img29.webp`,
        text: 'Breathwork, emotional reset techniques and workplace mindfulness sessions that ease anxiety, restore focus and build resilience through demanding, high-pressure moments.',
      },
      {
        title: 'Confidence Coaching',
        image: `${IMG}/img30.webp`,
        text: 'Programs that nurture self-worth, especially for Emirati professionals and emerging leaders, with voice empowerment techniques and assertive communication.',
      },
      {
        title: 'Culturally Sensitive Coaching',
        image: `${IMG}/img31.webp`,
        text: 'Confidential emotional support rooted in Islamic values and an understanding of Emirati culture: a safe space to express and reframe your challenges, without judgment.',
      },
      {
        title: 'Emotional Boundaries',
        image: `${IMG}/img32.webp`,
        text: 'Coaching on time-energy management and stepping back emotionally from work stress, so you can balance ambition, family roles and your own needs without burning out.',
      },
      {
        title: 'Connection, Purpose & Belonging',
        image: `${IMG}/img33.webp`,
        text: 'Help reconnecting with purpose and meaning in your work, through values-based coaching, gratitude practices and emotional alignment strategies that lift your daily motivation.',
      },
    ],
  },

  outcomes: {
    eyebrow: 'Targeted outcomes',
    title: 'A steadier, *more resilient you*',
    text: 'Emotional wellness is the foundation of confident, impactful leadership, built on authenticity, not suppression.',
    items: [
      'Clearer emotions, communication and workplace relationships',
      'More confidence in meetings, public speaking and decisions',
      'Lower stress and anxiety, and less risk of emotional exhaustion',
      'A stronger sense of purpose, fulfillment and identity at work',
      'Better emotional boundaries with colleagues and leadership',
      'Lasting resilience for high-pressure roles and leadership growth',
    ],
  },

  belief: {
    eyebrow: 'Our belief',
    quote: 'Emotional strength isn’t about hiding how you feel. It’s about honoring it, with grace, courage and compassion.',
    text: 'As Emirati professionals rise into leadership and high-impact roles, their emotional wellness has to rise with them. We don’t only support your mind: we uplift your inner self, through culturally aware care and heartfelt mentorship.',
    closing: 'Your wellness starts with a step, and lasts a lifetime.',
  },
}
