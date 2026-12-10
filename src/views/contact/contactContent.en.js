/*
 * Copy for the Contact Us page — the content of the live site's page
 * (mywellnessmyfuture.com/contact-us/), re-branded: the contact cards'
 * US-template buttons ("Find Local Affiliate", …, all "#") become real
 * actions, and their "mental health support" heading becomes ours.
 * Address, phone, email and socials come from the footer's content.
 * `*…*` in a title = the italic accent.
 */

import { CONTACT, SOCIALS } from '../../components/Footer/footerContent.en.js'

export const PAGE_HEAD = {
  title: 'Contact Us',
  crumbs: [
    { label: 'Home', href: '/' },
    { label: 'Contact Us' }, // current page
  ],
}

export const INTRO = {
  eyebrow: 'Let’s talk',
  title: 'Let’s talk, because healing starts with *real connection*',
  text: 'Whether you have a question, need guidance, or simply want to connect, we’re here to listen with care and help you take the next step toward healing.',
  follow: 'Follow us',
  socials: SOCIALS, // { label, href }: the brand names stay as they are
}

// the form: sent by email through the mini backend (server/index.js), see ContactPage.jsx
export const FORM = {
  title: 'Send us a message',
  required: 'Required',
  fields: [
    {
      name: 'firstName',
      label: 'First Name',
      placeholder: 'Enter your first name',
      required: true,
      autoComplete: 'given-name',
    },
    {
      name: 'lastName',
      label: 'Last Name',
      placeholder: 'Enter your last name',
      required: true,
      autoComplete: 'family-name',
    },
    {
      name: 'email',
      label: 'Email',
      placeholder: 'Enter your email address',
      required: true,
      type: 'email',
      inputMode: 'email',
      autoComplete: 'email',
    },
    {
      name: 'phone',
      label: 'Mobile Number',
      placeholder: '+971 50 123 4567',
      required: true,
      type: 'tel',
      inputMode: 'tel',
      autoComplete: 'tel',
    },
    {
      name: 'subject',
      label: 'Subject',
      placeholder: 'What is it about?',
      wide: true,
    },
    {
      name: 'message',
      label: 'Message',
      placeholder: 'Share why you are contacting us',
      multiline: true,
      wide: true,
    },
  ],
  errors: {
    firstName: 'Please enter your first name.',
    lastName: 'Please enter your last name.',
    email: 'Please enter your email address.',
    emailFormat: 'Please enter a valid email address, like name@example.com.',
    phone: 'Please enter your mobile number.',
    phoneFormat: 'Please enter a valid phone number (digits, spaces and + only).',
  },
  summary: 'Please check the highlighted fields.',
  submit: 'Send',
  sending: 'Sending…',
  // when it couldn't be sent (by the API's error code)
  failed: {
    too_many: 'You’ve sent several messages in a short time. Please try again in a few minutes.',
    captchaNeeded: 'One moment, we’re running a quick security check. Please press Send again.',
    captcha: 'The security check didn’t go through. Please try it again.',
    invalid: 'Please check the highlighted fields.',
    default: 'Sorry, your message couldn’t be sent. Please try again, or email us directly.',
  },
  success: {
    title: 'Thank you, we’ll be in touch soon',
    text: 'Your message has reached us. A member of our team will get back to you shortly.',
    again: 'Send another message',
  },
}

export const REACH = {
  eyebrow: 'Reach us',
  title: 'Other ways to *reach us*',
  cards: [
    {
      id: 'location',
      title: 'Our Location',
      lines: CONTACT.address,
      cta: { label: 'Get directions', href: CONTACT.mapUrl, external: true },
    },
    {
      id: 'phone',
      title: 'Phone Number',
      lines: [CONTACT.phone],
      ltr: true, // a number: always left to right
      cta: { label: 'Call us', href: CONTACT.phoneHref },
    },
    {
      id: 'email',
      title: 'Email Address',
      lines: [CONTACT.email],
      ltr: true,
      cta: { label: 'Email us', href: `mailto:${CONTACT.email}` },
    },
  ],
}

// the questions themselves are the home page's (components/Faq/faqContent.js)
export const FAQ = {
  eyebrow: 'FAQs',
  title: 'Everything you need to know before *starting your journey*',
}

export const CLOSING = {
  image: '/contact/img12.webp',
  alt: 'Three members of our community in conversation in a calm, softly lit lounge',
  title: 'Would you like to know *more about us*?',
  cta: { label: 'About Us', href: '/about-us/' },
}
