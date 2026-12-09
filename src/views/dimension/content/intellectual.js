/*
 * Copy for the Intellectual Wellness page — the content of the live
 * site's page (mywellnessmyfuture.com/intellectual-wellness/), re-branded:
 * same facts, lists and photos; the template's leftovers (four "0 %" bars
 * with therapy labels, "Read More" links to "#") are dropped, and the
 * women-only wording is made neutral. The live challenge cards name only
 * the problem, with no proposed fix, so they carry no answer.
 * `*…*` in a title = the italic accent.
 */

const IMG = '/intellectual'

export default {
  name: 'Intellectual Wellness',

  definition: {
    eyebrow: 'Definition & expanded focus',
    title: 'A mind that keeps *growing*',
    lead: 'Intellectual wellness means stimulating your mind through learning, creativity and critical thinking, so you stay sharp, inspired and adaptable at every stage of life.',
    text: 'In practice, it’s book clubs, lectures and educational workshops; creative expression through art, writing and innovation; mental challenges that feed growth and curiosity; new skills, hobbies and areas of expertise; and lifelong learning, in structured and informal formats alike.',
    image: `${IMG}/img83.webp`,
    imageAlt: 'A professional pausing in thought over her notebook, with paintbrushes and a laptop on the desk',
  },

  challenges: {
    eyebrow: 'Our challenges',
    title: 'Challenges & *potential impact*',
    text: 'Without chances to stretch your mind, work can slide into boredom, stagnation and disengagement.',
    items: [
      {
        title: 'Boredom',
        image: `${IMG}/img167.webp`,
        problem: 'A repetitive daily routine dulls creativity and leaves a growing sense of boredom.',
      },
      {
        title: 'Mental Stagnation',
        image: `${IMG}/img168.webp`,
        problem: 'Without continuous learning, the mind stalls and self-confidence starts to slip.',
      },
      {
        title: 'Lost Motivation',
        image: `${IMG}/img169.webp`,
        problem: 'Too little intellectual challenge leaves you with a weaker sense of achievement.',
      },
      {
        title: 'Disengagement',
        image: `${IMG}/img170.webp`,
        problem: 'Excessive bureaucracy slows down critical thinking across a team.',
      },
      {
        title: 'Undeveloped Skills',
        image: `${IMG}/img171.webp`,
        problem: 'Relying only on routine, automatic tasks limits innovation and holds back skill development.',
      },
      {
        title: 'Dogmatism',
        image: `${IMG}/img172.webp`,
        problem: 'Without a culture of thinking together, problem-solving narrows to a single point of view.',
      },
    ],
  },

  solutions: {
    eyebrow: 'Integrated health & healing',
    title: 'Solutions & *what it includes*',
    text: 'A thoughtfully designed pathway to mental engagement, creative expansion and intellectual confidence.',
    items: [
      {
        title: 'Lifelong Learning Opportunities',
        image: `${IMG}/img84.webp`,
        text: 'Engaging lectures, self-paced courses and curated resources made for busy professionals, on topics like emotional intelligence, Islamic psychology and innovation.',
      },
      {
        title: 'Creative Exploration',
        image: `${IMG}/img85.webp`,
        text: 'Artistic and intellectual expression through writing, journaling, calligraphy, painting or storytelling: practices that ease stress while sharpening self-awareness and cognitive flexibility.',
      },
      {
        title: 'Book Circles & Discussion Groups',
        image: `${IMG}/img86.webp`,
        text: 'Small, supportive communities exploring literature, culture, self-development and professional topics, building confidence in speaking, critical thinking and the exchange of ideas.',
      },
      {
        title: 'Skill-Building',
        image: `${IMG}/img87.webp`,
        text: 'Workshops on time management, public speaking, conflict resolution, digital literacy or starting a business, so you can lead, contribute and adapt with ease.',
      },
      {
        title: 'Critical Thinking & Reflection',
        image: `${IMG}/img88.webp`,
        text: 'Tools for deeper analysis, clearer decisions and better problem-solving, including value-aligned reflection questions and structured thought practices rooted in Islamic ethics.',
      },
      {
        title: 'Innovation & Curiosity Activation',
        image: `${IMG}/img89.webp`,
        text: 'Curiosity, developed as a life skill: exploring new hobbies, technologies, research fields or creative disciplines that speak to both intellect and soul.',
      },
    ],
  },

  outcomes: {
    eyebrow: 'Targeted outcomes',
    title: 'A sharper, *more curious you*',
    text: 'Intellectual growth fuels confidence, creativity and purpose at every stage of life. This is what we work toward.',
    items: [
      'Stronger critical thinking, clearer analysis and more confident communication',
      'An empowered voice in professional, cultural and educational conversations',
      'More motivation for learning, self-refinement and academic exploration',
      'Greater joy and satisfaction through mental challenge and creativity',
      'Ongoing brain stimulation that supports focus, memory and clarity',
      'A deeper sense of contribution, legacy and lifelong personal growth',
    ],
  },

  belief: {
    eyebrow: 'Our belief',
    quote: 'Intellectual wellness isn’t just for academics. It’s for every curious mind with the desire to grow.',
    text: 'Whether you’re building your skills at work, reading with your children or launching your next big idea, your thoughts are powerful. At My Wellness – My Future, we help you unlock that power, with grace, inspiration and support.',
    closing: 'Your wellness starts with a step, and lasts a lifetime.',
  },
}
