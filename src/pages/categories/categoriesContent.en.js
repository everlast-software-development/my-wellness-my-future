/*
 * Copy for the Wellness Categories page — the content of the live site's
 * page (mywellnessmyfuture.com/wellness-categories/), re-branded: the
 * old template's "Unwind" name becomes ours, cut-off sentences are
 * finished, same facts and figures. `*…*` in a title = the italic accent.
 */

import { BadgeCheck, CalendarClock, ShieldCheck, Sparkles } from 'lucide-react'
import { DIMENSIONS as ICONS } from '../../components/Hero/dimensions.js'

const icon = (name) => ICONS.find((d) => d.name === name)?.icon

export const PAGE_HEAD = {
  title: 'Wellness Categories',
  crumbs: [
    { label: 'Home', href: '/' },
    { label: 'Wellness Categories' }, // current page
  ],
}

export const WHY = {
  eyebrow: 'Why choose us',
  title: 'What makes us the *right choice* for you',
  text: 'Discover what makes our approach different: personalized, compassionate, and built entirely around your well-being.',
  image: '/services/img5.webp',
  stats: [
    { label: 'Therapist expertise', value: 95 },
    { label: 'Flexible access', value: 92 },
    { label: 'Personalized plans', value: 96 },
  ],
  features: [
    {
      title: 'Tailored Care',
      text: 'Every session is tailored to your needs, preferences and personal growth goals.',
      icon: Sparkles,
    },
    {
      title: 'Trusted Experts',
      text: 'Our therapists are certified, experienced and committed to providing safe, ethical care.',
      icon: BadgeCheck,
    },
    {
      title: 'Flexible Access',
      text: 'Choose online or in-person sessions that fit into your schedule.',
      icon: CalendarClock,
    },
    {
      title: 'Safe Space',
      text: 'A secure space where your privacy and your story are fully respected.',
      icon: ShieldCheck,
    },
  ],
}

export const DIMENSIONS = {
  eyebrow: 'Wellness Categories',
  title: 'Balanced living through *10 dimensions* of well-being',
  text: 'True wellness is more than physical health: it’s an interconnected journey that touches every part of life. At My Wellness – My Future, we care for all ten.',
  items: [
    {
      id: 'physical',
      title: 'Physical Wellness',
      text: 'Supports optimal body function through diagnostics, movement and recovery strategies.',
      href: '/physical-wellness.html',
      icon: icon('Physical'),
    },
    {
      id: 'emotional',
      title: 'Emotional Wellness',
      text: 'Cultivates self-awareness, resilience and emotional regulation.',
      href: '/emotional-wellness.html',
      icon: icon('Emotional'),
    },
    {
      id: 'mental',
      title: 'Mental Wellness',
      text: 'Tools to reduce burnout, enhance cognitive performance and support mental agility.',
      href: '/mental-wellness.html',
      icon: icon('Mental'),
    },
    {
      id: 'social',
      title: 'Social Wellness',
      text: 'Encourages healthy relationships and supportive work-life environments.',
      href: '/social-wellness.html',
      icon: icon('Social'),
    },
    {
      // "Spiritual" on the live page; "Quantum" everywhere else on the site
      id: 'quantum',
      title: 'Quantum Wellness',
      text: 'Fosters inner peace, purpose and alignment with your personal values, through reflective practice.',
      href: '/quantum-wellness.html',
      icon: icon('Quantum'),
    },
    {
      id: 'financial',
      title: 'Financial Wellness',
      text: 'Builds financial clarity, confidence and planning skills, and encourages responsible management.',
      href: '/financial-wellness.html',
      icon: icon('Financial'),
    },
    {
      id: 'intellectual',
      title: 'Intellectual Wellness',
      text: 'Stimulates lifelong learning, creativity and innovation, and the exploration of new ideas.',
      href: '/intellectual-wellness.html',
      icon: icon('Intellectual'),
    },
    {
      id: 'cultural',
      title: 'Cultural Wellness',
      text: 'Celebrates identity, traditions and shared values, encouraging cultural pride, inclusion and respect.',
      href: '/cultural-wellness.html',
      icon: icon('Cultural'),
    },
    {
      id: 'occupational',
      title: 'Occupational Wellness',
      text: 'Supports professional satisfaction, growth and balance: purposeful work, less stress, a clear direction.',
      href: '/occupational-wellness.html',
      icon: icon('Occupational'),
    },
    {
      id: 'environmental',
      title: 'Environmental Wellness',
      text: 'Improves your surroundings to support mental and physical health: clean, calming and sustainable.',
      href: '/environmental-wellness.html',
      icon: icon('Environmental'),
    },
  ],
}

export const BOOK = {
  eyebrow: 'Book a session',
  title: 'Begin your *wellness* journey with us',
  text: 'Ready to talk? Choose a comforting in-person setting, or the privacy of your own home.',
  options: [
    {
      title: 'Walk-in Therapy',
      text: 'Meet a specialist face to face, in a calm and private room.',
      image: '/services/img6.webp',
      cta: { label: 'Make an appointment', href: '#contact' },
    },
    {
      title: 'Virtual Therapy Session',
      text: 'Talk to a specialist online, from wherever you feel most at ease.',
      image: '/services/img3.webp',
      cta: { label: 'Book online now', href: '#contact' },
    },
  ],
  help: { text: 'Need help getting started? We’re here for you.', cta: { label: 'Join us', href: '/#membership' } },
}
