/*
 * Copy for the Financial Wellness page — the content of the live site's
 * page (mywellnessmyfuture.com/financial-wellness/), re-branded: same
 * facts, lists and photos; the template's leftovers (four "0 %" bars
 * with therapy labels, "Read More" links to "#") are dropped, and the
 * women-only wording is made neutral. The live challenge cards name
 * only the problem, so they carry no answer.
 * `*…*` in a title = the italic accent.
 */

const IMG = '/financial'

export default {
  name: 'Financial Wellness',

  definition: {
    eyebrow: 'Definition & expanded focus',
    title: 'Empowered, *not overwhelmed*',
    lead: 'Financial wellness means feeling empowered by your money, not overwhelmed by it, so you can build security and live with intention.',
    text: 'It’s about managing your finances with confidence, easing stress and planning for your goals. We focus on budgeting and money-mindset coaching; saving for self-care, emergencies and investments; financial literacy education; conscious spending aligned with your values; and income growth planning and wealth empowerment.',
    image: `${IMG}/img82.webp`,
    imageAlt: 'A team of Emirati colleagues smiling as they go through charts and reports together',
  },

  challenges: {
    eyebrow: 'Our challenges',
    title: 'Challenges & *potential impact*',
    text: 'Left unchecked, financial challenges, from rising debt to unclear savings goals, bring constant stress, insecurity and pressure, at home and at work.',
    items: [
      {
        title: 'Financial Stress',
        image: `${IMG}/img161.webp`,
        problem: 'A limited income against rising living costs can cause ongoing financial stress and chronic anxiety.',
      },
      {
        title: 'Overindebtedness',
        image: `${IMG}/img162.webp`,
        problem: 'Low financial literacy can lead to poor decisions, and to debt that grows over time.',
      },
      {
        title: 'Retirement Anxiety',
        image: `${IMG}/img164.webp`,
        problem: 'Without a retirement or long-term savings plan, your future financial security feels uncertain.',
      },
      {
        title: 'Family Pressure',
        image: `${IMG}/img163.webp`,
        problem: 'High family financial obligations can bring a constant sense of pressure, and of losing control.',
      },
      {
        title: 'Debt Buildup',
        image: `${IMG}/img166.webp`,
        problem: 'Unwise use of loans and consumer credit leads to mounting debt and monthly budget shortfalls.',
      },
      {
        title: 'Lack of Direction',
        image: `${IMG}/img165.webp`,
        problem: 'Without clear personal financial goals, your spending priorities scatter.',
      },
    ],
  },

  solutions: {
    eyebrow: 'An integrated approach',
    title: 'Solutions & *what it includes*',
    text: 'A culturally grounded path to financial independence, security and abundance.',
    items: [
      {
        title: 'Budgeting & Daily Planning',
        image: `${IMG}/img77.webp`,
        text: 'Simple, clear planning tools built for real life, whether you’re managing household expenses, personal savings or a business. We help you track your spending and ease financial stress.',
      },
      {
        title: 'Conscious Spending',
        image: `${IMG}/img78.webp`,
        text: 'Spend with intention, in line with Islamic values, your self-worth and your long-term goals, with support in spotting your spending triggers and planning for family support.',
      },
      {
        title: 'Money Mindset Reset',
        image: `${IMG}/img79.webp`,
        text: 'Faith-based coaching and self-worth exploration to loosen the inner beliefs that limit your financial growth, and build a mindset of trust and confidence, not fear or scarcity.',
      },
      {
        title: 'Saving & Emergency Security',
        image: `${IMG}/img80.webp`,
        text: 'Whether it’s a wedding fund, a family backup plan or a self-care budget, we help you build a smart savings structure that respects your needs today and prepares you for tomorrow.',
      },
      {
        title: 'Income Growth',
        image: `${IMG}/img81.webp`,
        text: 'Career counseling and income-expansion tools to help you ask for a raise, build a business, grow consulting work or find creative income streams, while protecting your energy and balance.',
      },
      {
        title: 'Financial Empowerment',
        image: `${IMG}/img76.webp`,
        text: 'Dedicated programs for Emirati employees: financial literacy, investment basics, negotiation skills and long-term family wealth planning, with private sessions, safe circles and mentorship options.',
      },
    ],
  },

  outcomes: {
    eyebrow: 'Targeted outcomes',
    title: 'Financial strength, *emotional freedom*',
    text: 'Financial strength unlocks emotional freedom, so you can live, give and grow with dignity and clarity.',
    items: [
      'Confidently managing spending, saving and zakat, with ease',
      'Greater emotional freedom around money and decisions',
      'Income aligned with your personal and religious values',
      'Investing in long-term dreams and short-term joys',
      'More confidence in earning, asking and negotiating fairly',
      'A deeper sense of independence, provision and self-respect',
    ],
  },

  belief: {
    eyebrow: 'Our belief',
    quote: 'True wealth isn’t only in your bank account. It’s peace of mind, freedom of choice, and living in line with your values.',
    text: 'Your financial wellness is deeply tied to your emotional and spiritual wellness. That’s why we support Emirati professionals in becoming intentional, educated and empowered in every financial decision.',
    closing: 'Your wellness starts with a step, and lasts a lifetime.',
  },
}
