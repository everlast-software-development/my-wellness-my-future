/*
 * Copy for the Environmental Wellness page — the content of the live
 * site's page (mywellnessmyfuture.com/environmental-wellness/), re-branded:
 * same facts, lists and photos; the template's leftovers (four "0 %" bars
 * with therapy labels, "Read More" links to "#") are dropped. The live
 * challenge cards only name the problem, so they carry no answer.
 * `*…*` in a title = the italic accent.
 */

const IMG = '/environmental'

export default {
  name: 'Environmental Wellness',

  definition: {
    eyebrow: 'Definition & expanded focus',
    title: 'The spaces that *shape you*',
    lead: 'Environmental wellness is about the spaces you live and work in, and the effect they have on your physical and emotional health.',
    text: 'By tuning what surrounds you, you can support cleaner habits, calmer moods and a healthier, more focused life. That means eco-conscious living and sustainable choices, a home detox from toxins, plastics and chemicals, better sound, light and air, clear digital boundaries, and restorative spaces for sleep, work and creativity.',
    image: `${IMG}/img69.webp`,
    imageAlt: 'A man tending potted plants on a woven rug in a bright, calm living room',
  },

  challenges: {
    eyebrow: 'Our challenges',
    title: 'Challenges & *potential impact*',
    text: 'When your environment is neglected, everyday spaces quietly become sources of stress and emotional discomfort.',
    items: [
      {
        title: 'Physical Fatigue',
        image: `${IMG}/img155.webp`,
        problem: 'Poor lighting and ventilation bring eye strain, headaches and tiredness, and drag down productivity.',
      },
      {
        title: 'Constant Noise',
        image: `${IMG}/img156.webp`,
        problem: 'Ongoing noise and distraction break your concentration and build nervous tension.',
      },
      {
        title: 'Clutter',
        image: `${IMG}/img158.webp`,
        problem: 'Cluttered, overcrowded workspaces create visual tension and wear down your sense of ease.',
      },
      {
        title: 'Toxic Materials',
        image: `${IMG}/img157.webp`,
        problem: 'Unhealthy building materials can trigger breathing problems and allergies in the people who use the space.',
      },
      {
        title: 'Lack of Privacy',
        image: `${IMG}/img159.webp`,
        problem: 'Too little privacy or personal space can leave you feeling overwhelmed.',
      },
      {
        title: 'Facility Neglect',
        image: `${IMG}/img160.webp`,
        problem: 'Poor upkeep makes a workplace uncomfortable, and leaves the people in it feeling neglected.',
      },
    ],
  },

  solutions: {
    eyebrow: 'Integrated health & healing',
    title: 'Solutions & *what it includes*',
    text: 'A practical, mindful approach to improving the places where you live and work.',
    items: [
      {
        title: 'Eco-Conscious Living',
        image: `${IMG}/img70.webp`,
        text: 'Guidance and tips on sustainable habits in line with UAE environmental values: less plastic, ethical consumption, and mindful use of energy and water at home and at work.',
      },
      {
        title: 'Digital Space Detox',
        image: `${IMG}/img71.webp`,
        text: 'Clear up your digital world: rein in phone overuse, cut screen time, declutter your virtual files and set healthier tech boundaries that protect your mental clarity.',
      },
      {
        title: 'Environmental Harmony',
        image: `${IMG}/img72.webp`,
        text: 'Tune the atmosphere of your spaces (lighting, sound, temperature and scent) to ease anxiety, lift your mood, and add comfort and productivity.',
      },
      {
        title: 'Home & Office Wellness Design',
        image: `${IMG}/img73.webp`,
        text: 'Practical design principles that arrange your space for movement and restoration: natural light, green elements, and ergonomic comfort for long hours at a desk or a remote setup.',
      },
      {
        title: 'Environmental Toxin Awareness',
        image: `${IMG}/img74.webp`,
        text: 'Help spotting and cutting your exposure to common stressors, such as harsh chemicals, air pollutants and artificial fragrances, through safer products and ventilation tips.',
      },
      {
        title: 'Nature Connection',
        image: `${IMG}/img75.webp`,
        text: 'Regular time with the natural world, from mindful beach walks to desert meditation and greenery breaks, to settle your nervous system and reconnect with your roots.',
      },
    ],
  },

  outcomes: {
    eyebrow: 'Targeted outcomes',
    title: 'Spaces that *restore you*',
    text: 'Well-designed spaces can restore your energy, sharpen your mind and lift your spirit. Here’s what we work toward.',
    items: [
      'Healthier indoor spaces for relaxation, creativity and clarity',
      'Less overstimulation and screen fatigue from digital clutter',
      'Mindful daily habits rooted in sustainability and faith-based stewardship',
      'Steadier emotional balance through better sensory surroundings',
      'More connection to nature, peace and grounding in your day',
      'Less exposure to harmful toxins and triggers at home or at work',
    ],
  },

  belief: {
    eyebrow: 'Our belief',
    quote: 'The spaces we live in shape how we think, feel and function.',
    text: 'Whether you work from a modern office in Abu Dhabi, a creative studio in Dubai or your own majlis at home, your surroundings should reflect care, harmony and renewal. We help you turn them into spaces that heal and empower you.',
    closing: 'Your wellness starts with a step, and lasts a lifetime.',
  },
}
