/*
 * Copy for the About page — the same text as the live site's "About Us"
 * page (mywellnessmyfuture.com/about-us/).
 */

import { Gift, HandHeart, Handshake, Lightbulb, Network, Sprout } from 'lucide-react'

export const PAGE_HEAD = {
  title: 'About Us',
  crumbs: [
    { label: 'Home', href: '/' },
    { label: 'About Us' }, // current page
  ],
}

export const WHO_WE_ARE = {
  eyebrow: 'Who We Are',
  title: 'My Wellness – My Future',
  image: '/about/who-we-are.webp', // the team, from the live About page
  text:
    'It is more than a health initiative, it’s a growing community committed to empowering women to take control of their physical, and mental wellness. Founded in partnership with Everlast Wellness Medical Center in Abu Dhabi, we bring together science, care, and inspiration to create a sustainable culture of prevention. It is more than a health initiative, it’s a growing community committed to empowering women to take control of their physical, emotional, and mental wellness. Founded in partnership with Everlast Wellness Medical Center in Abu Dhabi, we bring together science, and inspiration to create a sustainable culture of prevention, and self-confidence. Our programs are built on evidence-based wellness practices, innovative medical care, and a deep belief that true health is the key to a fulfilled life. Whether you’re beginning your wellness journey or seeking advanced holistic solutions, you’re welcome here. We started our program in March 2023 and successfully implemented it in October 2023.',
  story: {
    title: 'Our Story',
    text:
      'Through our workshops, memberships, and outreach, we are building a new generation of Emirati employees who take charge of their wellness, inspire others, and create ripple effects in their families, workplaces, and societies.',
  },
}

// "Our Goals": heading + photo on the left, six goal cards on the right
export const GOALS = {
  eyebrow: 'Our Goals',
  title: 'Your wellness starts with a step and lasts a *lifetime*', // *…* = italic, sand
  text: 'Together, we’re building a healthier, happier and more balanced tomorrow.',
  image: '/about/goals/team.webp', // from the live About page
  items: [
    {
      title: 'Awareness',
      text: 'Raise awareness about the importance of preventive health and mental wellness.',
      icon: HandHeart,
    },
    {
      title: 'Regenerative',
      text: 'Promote non-invasive, regenerative, and holistic approaches to beauty and aging.',
      icon: Sprout,
    },
    {
      title: 'Offers',
      text: 'Offer the best wellness programs that serve Emirati employee of all ages.',
      icon: Gift,
    },
    {
      title: 'Creativity',
      text: 'Create a safe space for Emirati employees to learn, grow, and support one another.',
      icon: Lightbulb,
    },
    {
      title: 'Partnership',
      text: 'Partner with health experts, media, and institutions to spread our mission regionally and globally.',
      icon: Handshake,
    },
    {
      title: 'Transformation',
      text: 'We support meaningful growth and healing, helping Emirati employees build their strength.',
      icon: Network,
    },
  ],
}

// "Our Mission & Vision" — the same text as the live About page
export const MISSION_VISION = {
  eyebrow: 'Our Mission & Vision',
  title: 'Turning compassion into action that *creates impact*', // *…* = italic
  intro: 'That project leads the idea of redefine employee’s health by shifting the focus of the treatment.',
  items: [
    {
      label: '01',
      title: 'Our Mission',
      image: '/about/mission/mission.webp',
      text: 'At My Wellness – My Future, our mission is to transform the way Emirati employees experience health by building a culture that prioritizes prevention, empowerment, and education. We are dedicated to creating a safe and inclusive space where them of all ages feel supported, informed, and inspired to take control of their well-being. Our approach goes beyond clinical care — we believe that wellness begins with knowledge, and that true beauty and vitality come from a balance between physical, mental, and emotional health. Through science-based programs, community engagement, and compassionate guidance, we help women make confident choices, and sustainable wellness.',
    },
    {
      label: '02',
      title: 'Our Vision',
      image: '/about/mission/vision.webp',
      text: 'We envision a world where every Emirati employee lives in harmony with her body, mind, and spirit — where wellness is not a luxury but a right, and where access to accurate health information is universal. Our vision is to create a future where employee lead with confidence, make empowered health decisions, and inspire healthier communities around them. We dream of a region where wellness is deeply embedded in culture, where aging is embraced with grace, and where every employee has the tools, support, and education she needs to thrive. My Wellness – My Future aims to be a guiding light in that transformation — a voice of truth, a force of healing, and a home for every employees seeking wholeness and well-being.',
    },
  ],
}
