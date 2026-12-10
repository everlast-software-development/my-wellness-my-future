# My Wellness My Future — Project Documentation

> Single source of truth for the website: what it is, how it is built, what every part does, where every form sends its data, and how to run, configure and deploy it.
>
> Written from the source code on branch `next-migration` (December 2026). Every statement points to the file it comes from. Where something could not be verified, this document says **"Not identified in the source code"**. Where `README.md` or a code comment disagrees with the code, the code is followed and the difference is noted.
>
> **Working-tree note:** at the time of writing, two changes existed in the working tree but were not yet committed: the Arabic font switch to **Cairo** (`src/i18n/arabic.css`, `package.json`, 16 CSS files) and the **hidden Turnstile** widget (`src/site/Turnstile.jsx`, `src/views/contact/Contact.css`, `src/views/contact/contactContent.*.js`). This document describes the code including those changes.

---

## Table of contents

- [A. Project Overview](#a-project-overview)
- [B. Project Structure](#b-project-structure)
- [C. Pages & Sections](#c-pages--sections)
- [D. Features & Functionality](#d-features--functionality)
- [E. Forms & Email Configuration](#e-forms--email-configuration)
- [F. Backend & API](#f-backend--api)
- [G. Environment Variables & Configuration](#g-environment-variables--configuration)
- [H. SEO & Performance](#h-seo--performance)
- [I. Security](#i-security)
- [J. Dependencies](#j-dependencies)
- [K. Deployment & Hosting](#k-deployment--hosting)
- [L. Maintenance & Troubleshooting](#l-maintenance--troubleshooting)
- [M. External Services & Integrations](#m-external-services--integrations)
- [N. Implementation Status Summary](#n-implementation-status-summary)

---

## A. Project Overview

### Website

| | |
|---|---|
| **Name** | My Wellness My Future (Arabic: صحتي مستقبلي) |
| **Domain** | `https://mywellnessmyfuture.com` (`SITE_URL` in `src/site/paths.js`) |
| **Business type / industry** | Health and wellness: a wellness initiative run with Everlast Wellness Medical Center in Abu Dhabi (`PAGE_META.about` in `src/site/meta.js`; footer credit "Powered by Everlast Wellness" in `src/components/Footer/Footer.jsx`) |
| **Audience** | Emirati employees and professionals in the UAE (copy in `src/site/meta.js`, `src/components/Approach/approachContent.en.jsx`, `src/views/programs/programsContent.en.js`) |
| **Languages** | English (at `/`) and Arabic (at `/ar/`, right-to-left) |

### Purpose and objectives

Present the programme's philosophy, services (preventive health, mental health support, regenerative & aesthetic care, the My BioFit programme, memberships), the 10 "dimensions of wellness", events and campaigns, and a blog; and let visitors get in touch (contact form) or leave their email to join the community (footer field).

### Feature summary

- 7 main pages, 10 wellness-dimension pages and 17 blog posts, each in English and Arabic: **68 pre-rendered pages** (see [C](#c-pages--sections)).
- Animated, editorial design: intro loader, pinned hero, scroll reveals, smooth scrolling, page-transition curtain, a procedural vine and a painted footer meadow (see [D](#d-features--functionality)).
- Two working forms that send email through a small Node backend, with Cloudflare Turnstile, a honeypot and rate limiting (see [E](#e-forms--email-configuration)).
- SEO metadata per page with hreflang alternates, a sitemap and robots.txt (see [H](#h-seo--performance)).

### Technologies (resolved versions from `package-lock.json` / `server/package-lock.json`)

| Area | Technology | Version |
|---|---|---|
| Framework | Next.js (App Router, static export) | 16.5.1 |
| UI | React / React DOM | 19.3.1 / 19.3.1 |
| Animation | GSAP (+ ScrollTrigger, SplitText, CustomEase) | 3.15.1 |
| Smooth scroll | Lenis | 1.3.27 |
| Icons | lucide-react | 1.78.0 |
| Fonts | @fontsource-variable/manrope, @fontsource/cormorant-garamond, @fontsource-variable/cairo | 5.3.0, 5.3.0, 5.3.1 |
| Styling | Plain CSS (one stylesheet per component/view) | — |
| Backend | Node.js `node:http` server + Nodemailer | Node ≥ 24 (`server/package.json`), Nodemailer 10.6.5 |
| Web server | Caddy 2 (Alpine package, in the Docker image) | Version not pinned (`apk add caddy` in `Dockerfile`) |
| Linter | oxlint | 1.94.0 |
| Language | JavaScript (JSX); no TypeScript | — |

---

## B. Project Structure

### Folder tree

```
my-wellness-my-future/
├── package.json / package-lock.json   Frontend deps and scripts (dev, build, start, api, lint)
├── next.config.mjs                    Static export for builds; /api proxy for the dev server
├── jsconfig.json                      Path alias @/* → src/*
├── .oxlintrc.json                     Linter rules (react + oxc plugins)
├── Dockerfile                         3-stage image: build site → install API deps → run Caddy + Node
├── start.sh                           Starts the Node API and Caddy; stops the container if either dies
├── Caddyfile                          Web server: static files, /api proxy, redirects, caching, headers
├── railway.toml                       Railway build (Dockerfile) and health check (/api/health)
├── .gitignore / .dockerignore         Keep node_modules, builds and .env files out of git / the image
├── .gitattributes                     *.sh files always use LF line endings
├── README.md                          Developer guide (see notes on differences in L)
├── AGENTS.md                          Next.js agent-rules block, written by `next dev`
├── SITE_PROMPT.md                     Old design spec from the Vite version (out of date)
├── server/                            Forms backend
│   ├── index.js                       HTTP server: /api/contact, /api/join, /api/config, /api/health
│   ├── emails.js                      HTML + plain-text email templates
│   ├── package.json / package-lock.json  nodemailer only
│   └── .env.example                   Template of every backend setting
├── public/                            Static assets (all images WebP)
│   ├── favicon.svg, brand/logo.svg
│   ├── hero/                          tree-loop.mp4 (hero video), posters
│   ├── about/, blog/, contact/, events/, faq/, programs/, services/, testimonials/
│   └── physical/ … environmental/     One image folder per wellness dimension (10)
└── src/
    ├── app/                           Next.js routes (see Routing)
    ├── site/                          Root layout, page shell, paths, SEO, API client, Turnstile
    ├── i18n/                          Language context and helpers; Arabic font + RTL CSS
    ├── components/                    Home-page sections and shared Navbar/Footer/Pill
    ├── views/                         One folder per page (view + CSS + content files)
    ├── motion/                        GSAP/Lenis animation system
    ├── transition/                    Page-transition curtain
    ├── hooks/useHeroAssets.js         Intro-loader progress (video + fonts)
    ├── assets/logo.js                 Logo SVG path data
    └── index.css, light.css, glass.css, fit-screen.css   Global styles
```

Ignored, not part of the repository: `node_modules/`, `.next/`, `out/` (build output), `dist/` (old Vite build output, leftover), `server/.env`, `server/.env.backup`, `server/.env.production` (see [I](#i-security)).

### Entry points

| Side | Entry point |
|---|---|
| Frontend (English) | `src/app/(en)/layout.jsx` → `src/site/RootLayout.jsx` (`lang="en"`) |
| Frontend (Arabic) | `src/app/(ar)/layout.jsx` → `src/site/RootLayout.jsx` (`lang="ar"`, `dir="rtl"`) |
| Backend | `server/index.js` (started by `start.sh` in production, `npm run api` locally) |
| Container | `start.sh` (Docker `CMD`) |

### Routing structure

Next.js App Router with two **route groups**, each with its own root layout:

| Route file (English; Arabic mirror under `src/app/(ar)/ar/`) | URL | Renders |
|---|---|---|
| `src/app/(en)/page.jsx` | `/` | `src/views/home/HomePage.jsx` |
| `src/app/(en)/about-us/page.jsx` | `/about-us/` | `views/about/AboutPage.jsx` in `PageShell` |
| `src/app/(en)/programs-services/page.jsx` | `/programs-services/` | `views/programs/ProgramsPage.jsx` |
| `src/app/(en)/wellness-categories/page.jsx` | `/wellness-categories/` | `views/categories/CategoriesPage.jsx` |
| `src/app/(en)/events-campaigns/page.jsx` | `/events-campaigns/` | `views/events/EventsPage.jsx` |
| `src/app/(en)/contact-us/page.jsx` | `/contact-us/` | `views/contact/ContactPage.jsx` |
| `src/app/(en)/blog/page.jsx` | `/blog/` | `views/blog/BlogPage.jsx` |
| `src/app/(en)/[slug]/page.jsx` | `/<slug>/` | `src/site/slugPages.jsx`: a dimension slug → `DimensionPage`, otherwise → `PostPage` |
| `src/app/sitemap.js` | `/sitemap.xml` | Static sitemap |
| `src/app/robots.js` | `/robots.txt` | Static robots file |

- `[slug]` uses `generateStaticParams = slugParams` (10 dimension slugs + 17 post slugs) and `dynamicParams = false`: any other slug is a 404.
- URLs end in a slash (`trailingSlash: true`, `next.config.mjs`).
- **404:** there is no custom `not-found` page; the build produces Next.js's default `out/404.html`, which Caddy serves for missing paths (`handle_errors 404` in `Caddyfile`).
- **Redirects** (Caddy, old WordPress URLs, all 301): `/faqs/` → `/#faq`, `/membership/` → `/#membership`, `/reviews/` → `/#testimonials`, `/join-us/` → `/#membership`, `/health-club/` → `/programs-services/`, `/app-features/` → `/`, `/career/` → `/about-us/`, `/sample-page/` → `/`, `/category/*` → `/blog/` (`Caddyfile`).
- Page paths are defined once in `PATHS` (`src/site/paths.js`); Arabic links are generated by `localePath` / `contentFor` (`src/i18n/lang.js`).

### Component tree

```
RootLayout(lang)  — <html lang dir>, curtain CSS/script/markup, LangProvider
├── HomePage
│   ├── BootMarkup + Preloader          (intro loader, first page of a visit only)
│   ├── Navbar
│   ├── main: Hero · Intro · Services · Approach (Promise) · Testimonials (PhotoCard | VideoCard) · Membership (AnimatedPrice) · Faq
│   └── Footer (JoinForm, meadow canvas)
└── PageShell                           (every other page: curtain + motion runtime)
    └── AboutPage | ProgramsPage | CategoriesPage | EventsPage | ContactPage (ContactForm → Turnstile)
        | BlogPage (Featured, Listing → PostCard) | PostPage (Article, PostNav, Related → PostCard, CTA) | DimensionPage
        each: Navbar · main[PageHead · sections] · Footer
```

### State management

No global store. State is local React state (`useState`/`useRef`) inside components (forms, accordions, menus, filters, video cards). The current language is a React context (`LangProvider`, `src/i18n/LangProvider.jsx`). A few cross-page flags use `sessionStorage` (`mwmf:intro`, `mwmf:curtain`, `src/transition/curtain.js`) and `window.__lenis` / `window.__pendingHash` share the smooth-scroll instance and an incoming `#hash` between modules.

---

## C. Pages & Sections

Every page exists in English and Arabic. Page copy comes from content files next to each view (`*Content.en.js` / `*Content.ar.js`); the Arabic files reuse the English structure and translate the text.

### Home — `/` (`src/views/home/HomePage.jsx`)

| # | Section | Content | Behaviour | Data source |
|---|---|---|---|---|
| 0 | Intro loader (`BootMarkup`, `Preloader`) | Logo drawing + progress | First page of a visit only (`mwmf:intro`); logo flies into the navbar; scroll locked until ready | `src/components/Preloader/Preloader.jsx`, `src/hooks/useHeroAssets.js` |
| 1 | Navbar | Logo, 7 links, language switch, mobile menu | See [Shared components](#shared-components) | `src/components/Navbar/Navbar.jsx` |
| 2 | Hero `#home` | Eyebrow "Live healthier. Longer.", title "My Wellness. My Future.", subtitle; phones: "Discover our programs" button + "Get in touch" link | Video on desktop only; still image on phones; desktop pins and shrinks into a card with a "Discover our programs" link to `#services` | Inline `COPY` in `src/components/Hero/Hero.jsx` |
| 3 | Intro `#about` ("Our philosophy") | Headline, paragraph, 4 goals with icons | Photo background; reveals | `INTRO` in `src/components/Approach/approachContent.en.jsx` |
| 4 | Services `#services` ("How we care") | 4 cards (BioFit, Preventive, Regenerative, Membership) linking to `/programs-services/#<id>`; "View all services" | Desktop: hover panel; phones: swipeable row | `src/components/Services/servicesContent.en.js` |
| 5 | Promise `#promise` | Photo + Promise card ("Book a consultation" → `#contact`), Mission, Vision, closing line | Desktop: pinned; photo opens to full screen as you scroll | `PROMISE`, `MISSION`, `VISION` in `approachContent.en.jsx` |
| 6 | Testimonials `#testimonials` | 3 cards: 1 photo testimonial, 2 video testimonials | Click-to-play YouTube; phones: swipe row | `src/components/Testimonials/testimonialsContent.en.js` |
| 7 | Membership `#membership` | Monthly/Yearly switch; Free, Premium (featured), VIP plans; each button → `#contact` | Animated price change; phones: swipe row | `src/components/Membership/membershipContent.en.js` |
| 8 | FAQ `#faq` | 6 questions; "Still have questions?" card (Contact page + call link) | Accordion, one open at a time | `src/components/Faq/faqContent.en.js`; phone from `CONTACT` |
| 9 | Footer `#contact` | Call-to-action, join field, links, address, socials | Painted meadow; see [Shared components](#shared-components) | `src/components/Footer/footerContent.en.js` |

### About — `/about-us/` (`src/views/about/AboutPage.jsx`, content `aboutContent.*.js`)

1. `PageHead` (title + breadcrumb).
2. `#who-we-are`: team photo, "Who We Are" text, "Our Story" card.
3. `#goals`: 6 goals (Awareness, Regenerative, Offers, Creativity, Partnership, Transformation) around an arch photo.
4. `#mission-vision`: 01 Mission, 02 Vision, photos on alternating sides.

Static apart from scroll reveals.

### Programs & Services — `/programs-services/` (`src/views/programs/ProgramsPage.jsx`, content `programsContent.*.js`)

1. `PageHead`.
2. Intro: portrait with a "91%" count-up stat; two formats (Individual Consultation, Online Sessions).
3. `#services`: `#preventive`, `#mental-health`, `#regenerative`, each with an icon, lists and a note.
4. `#biofit`: "Book a consultation" + 4-stage timeline (Reset 3 months, Transformation 6, Wellness Plan 9, The Experience 1 year).
5. `#membership`: navy panel with Free / Premium ("Most chosen") / VIP tiers (no prices); "Join us" → `/#membership`.

### Wellness Categories — `/wellness-categories/` (`src/views/categories/CategoriesPage.jsx`, content `categoriesContent.*.js`)

1. `PageHead`.
2. `#dimensions`: 10 numbered cards, each "Explore" → its dimension page.
3. `#why`: 3 stat bars that fill when seen (95%, 92%, 96%), photo, 4 features.
4. `#book`: Walk-in and Virtual therapy options (→ `#contact`) and a help line (→ `/#membership`).

### Events & Campaigns — `/events-campaigns/` (`src/views/events/EventsPage.jsx`, content `eventsContent.*.js`)

1. `PageHead`.
2. `#awareness`: `#hormone-wellness`, `#mental-health`, `#back-to-practice`.
3. `#campaigns`: `#ramadan-wellness-screening`, `#back-to-work-health-check`, `#preventive-health-days`.
4. `#closing`: quote, "Book a consultation" (→ `#contact`), "Explore our programs".

### Contact — `/contact-us/` (`src/views/contact/ContactPage.jsx`, content `contactContent.*.js`)

1. `PageHead`.
2. `#talk`: intro text, social icons, **contact form** (see [E.1](#e1-contact-form)).
3. `#reach`: Location (Google Maps), Phone (`tel:`), Email (`mailto:`) cards.
4. `#faq`: the home FAQs as a numbered accordion.
5. `#more`: photo + link to About.

### Blog — `/blog/` (`src/views/blog/BlogPage.jsx`, content `blogContent.*.js`, posts `posts.*.js`)

1. `PageHead`.
2. Featured "Latest post" (only when no category filter is active).
3. Category filter buttons ("All posts" + categories that have posts; kept in the URL as `?category=<id>`).
4. Post grid, 9 at a time, "Load more posts" button and a "Showing n of total posts" count.

No search: **Not identified in the source code**.

### Blog post — `/<post-slug>/` (`src/views/blog/PostPage.jsx`)

`PageHead` (Home › Blog › title) · meta line (category chip → its dimension page, date, reading time at ~200 words/minute) · photo · audio player when the post has one (13 of 17) · article body (blocks: h2, h3, p, quote, list) · "Back to the blog" · Older/Newer links · 3 related posts · "Book a consultation" CTA (→ `#contact`).

The 17 posts (`src/views/blog/posts.en.js`): `start-your-journey-to-better-health-in-abu-dhabi-simple-steps-to-a-balanced-life`, `invest-in-your-mental-health-for-a-clearer-and-more-exceptional-future`, `building-healthy-relationships-and-social-wellness-bonds-in-a-strong-communityin-abu-dhabi`, `frequently-asked-questions-my-emotional-wellness-my-future-program`, `my-wellness-my-future-through-environmental-health`, `balancing-body-and-ambition-physical-wellness-struggles-faced-by-emirati-professionals`, `programs-services-1`, `events-campaigns-1`, `introduction-to-emotional-wellness`, `introduction-to-social-wellness`, `introduction-to-intellectual-wellness`, `introduction-to-cultural-wellness`, `introduction-to-financial-wellness`, `introduction-to-environmental-wellness`, `introduction-to-occupational-wellness`, `introduction-to-mental-wellness`, `introduction-to-physical-wellness`. Arabic texts: `posts.ar.a.js`, `posts.ar.b.js`, `posts.ar.c.js`, merged in `posts.ar.js`; `posts.js` falls back to English (marked `lang="en" dir="ltr"`) where a translation is missing.

### Wellness dimension — `/<dimension>-wellness/` (`src/views/dimension/DimensionPage.jsx`)

Slugs: `physical-wellness`, `emotional-wellness`, `mental-cognitive-wellness`, `social-wellness`, `quantum-wellness`, `financial-wellness`, `intellectual-wellness`, `cultural-wellness`, `occupational-wellness`, `environmental-wellness` (`DIMENSION_SLUGS`, `src/site/paths.js`). Content: `src/views/dimension/content/<id>.js` and `content/ar/<id>.js`; images `public/<id>/`.

1. `PageHead` (Home › Wellness › name).
2. Definition: text, "On this page" links, photo.
3. `#challenges`: cards (problem + "Our answer"; answers exist only in `physical.js`); phones: swipe row.
4. `#solutions`: navy panel of cards; phones: swipe row inside the panel.
5. `#outcomes`: numbered list.
6. Belief quote, "Book a consultation" (→ `#contact`), "All wellness categories".

### Shared components

| Component | File | Used on |
|---|---|---|
| Navbar | `src/components/Navbar/Navbar.jsx` | Every page |
| Footer | `src/components/Footer/Footer.jsx` (+ `meadow.js`, `meadowPaint.js`, `meadowWorker.js`) | Every page |
| PageHead | `src/views/shared/PageHead.jsx` | Every page except home |
| Title, useSeen, CountUp | `src/views/shared/bits.jsx` | Blog, Post, Categories, Contact, Dimension, Events, Programs |
| Pill (button), PillArrow, PillDot | `src/components/ui/Pill.jsx`, styles `actions.css` | Hero, Promise, Membership, FAQ, Footer, inner pages |
| PostCard, PostMeta | `src/views/blog/PostCard.jsx` | Blog, Post |
| Turnstile | `src/site/Turnstile.jsx` | Contact form |
| PageShell | `src/site/PageShell.jsx` | Every page except home |
| Preloader / BootMarkup | `src/components/Preloader/Preloader.jsx` | Home |

**Navbar:** logo (home link; the name is its `aria-label`), 7 links (Home, About, Services, Wellness, Events, Blog, Contact), the other-language link, and a menu button below 1280px. The active link has a sliding underline (home: follows the section in view; inner pages: the current page). A faint tint at the top, a frosted bar after 40px of scroll. The mobile menu panel follows the page theme (navy over dark, cream over light).

**Footer:** call to action ("Join the community" → `https://mywellnessmyfuture.com/join-us/`, new tab), brand + **join field** (see [E.2](#e2-footer-join-field)), Explore and Wellness link columns, address/phone/email, Instagram/TikTok/Snapchat, copyright, "Powered by Everlast Wellness", Terms and Privacy links (placeholders, `href="#"`).

**Modals:** none (**Not identified in the source code**).

---

## D. Features & Functionality

### Navigation & routing

| Feature | Status | Where |
|---|---|---|
| Desktop navbar with active-link underline | Implemented | `Navbar.jsx` (IntersectionObserver on home) |
| Mobile menu (below 1280px) | Implemented | `Navbar.jsx`, `Navbar.css` |
| Language switch (same page in the other language) | Implemented | `otherLangPath`, `src/i18n/lang.js` |
| Page-transition curtain on internal links | Implemented | `src/transition/curtain.js` |
| Deep links to home sections from other pages (`/#faq`) | Implemented | `curtain-boot.js` stores the hash; `HomePage.jsx` scrolls to it once ready |
| Old WordPress URL redirects | Implemented | `Caddyfile` |
| Custom 404 page | Not implemented (Next.js default 404) | `out/404.html` |

### Forms & validation

| Feature | Status | Where |
|---|---|---|
| Contact form with client + server validation, sending email | Implemented | [E.1](#e1-contact-form) |
| Footer join field sending email | Implemented | [E.2](#e2-footer-join-field) |
| Confirmation email to the visitor | Not implemented | — |
| Storing submissions (database/file) | Not implemented | — |

### Search, filters & interactive elements

| Feature | Status | Where |
|---|---|---|
| Blog category filter (in URL) | Implemented | `BlogPage.jsx` |
| Blog "Load more" (9 per step) | Implemented | `BlogPage.jsx` (`PAGE = 9`) |
| Site/blog search | Not implemented | — |
| FAQ accordions | Implemented | `Faq.jsx`, `ContactPage.jsx` |
| Membership Monthly/Yearly switch | Implemented | `Membership.jsx` |
| Video testimonials (click-to-load YouTube, one at a time, pause off-screen) | Implemented | `VideoCard.jsx` |
| Blog audio player | Implemented | `PostPage.jsx` |
| Swipeable card rows on phones (`.m-swipe`) | Implemented | `src/components/ui/actions.css`, Services CSS |
| Count-up stats | Implemented | `CountUp` in `bits.jsx` |
| Magnetic buttons | Partially implemented: the code exists (`src/motion/micro.js`) but no element on the site has `data-magnetic` or `.hero__cta`, so it has no effect | `micro.js` |

### Authentication & user management

Not implemented. There are no accounts, logins or protected pages (**Not identified in the source code**).

### API integrations & third-party services

Forms backend (own), Cloudflare Turnstile, SMTP mail server (via Nodemailer), YouTube embeds, Google Maps links, social links. Details in [M](#m-external-services--integrations).

### Animations & interactive behaviour

| Behaviour | Status | File |
|---|---|---|
| Intro loader (first page of a visit) | Implemented | `Preloader.jsx`, `useHeroAssets.js` |
| Smooth scrolling (Lenis, 0.75s glide) | Implemented (off with reduced motion) | `src/motion/runtime.js` |
| Hero entrance; desktop pin + shrink to card | Implemented | `src/motion/hero.js` |
| Promise section pin; photo opens to full screen (desktop) | Implemented | `src/motion/scenes.js` |
| Scroll reveals (`data-rise`, `data-rise-stagger`, `data-blur-words`) | Implemented (faster on phones) | `scenes.js`, `core.js` |
| Section reveals (testimonials, membership, FAQ) | Implemented | `src/motion/sections.js` |
| Page background colour shifts per section (home only) | Implemented | `src/motion/background.js` |
| Navbar theme switch (dark/light) | Implemented | `background.js`, `hero.js`, `runtime.js` |
| Procedural vine in the margins (desktop, home), fades in with scroll | Implemented | `src/motion/vine.js` |
| Painted meadow in the footer (Web Worker) | Implemented | `Footer/meadow.js`, `meadowWorker.js`, `meadowPaint.js` |
| Page-transition curtain | Implemented | `src/transition/` |
| Pill button hover (circle fill, arrow, lean) | Implemented | `Pill.jsx`, `actions.css` |

Motion breakpoints (`src/motion/mq.js`): desktop `(min-width: 900px) and (prefers-reduced-motion: no-preference)`, mobile `(max-width: 899px) and (prefers-reduced-motion: no-preference)`. The motion code is loaded with a dynamic `import()` after the page appears (`HomePage.jsx`, `PageShell.jsx`).

### Accessibility

| Feature | Status | Where |
|---|---|---|
| `lang` and `dir` on `<html>`; English fallback text marked `lang="en" dir="ltr"` | Implemented | `RootLayout.jsx`, `PostCard.jsx` |
| Reduced motion respected (JS + CSS) | Implemented | `mq.js`, `runtime.js`, `index.css`, `motion.css`, `curtain.css` |
| Visible focus styles (`:focus-visible`) | Implemented | `src/index.css` + component CSS |
| `aria-current` on nav and breadcrumb | Implemented | `Navbar.jsx`, `PageHead.jsx` |
| Form labels, `aria-invalid`, `aria-describedby`, live summary, focus to first error / thank-you | Implemented | `ContactPage.jsx`, `Footer.jsx` |
| Decorative layers `aria-hidden`; decorative images `alt=""` | Implemented | various |
| Touch targets enlarged on touch screens | Implemented | `actions.css`, `Testimonials.css` |
| Skip-to-content link | Not implemented | — |

### Other

| Feature | Status |
|---|---|
| English/Arabic bilingual site with RTL layout | Implemented |
| Hero video only on desktop (phones get a 71 KB still) | Implemented (`Hero.jsx`) |
| Analytics / tracking | Not implemented (none found) |
| Structured data (JSON-LD) | Not implemented |

---

## E. Forms & Email Configuration

The site has exactly **two forms**. Both are traced end to end below. No other `<form>` exists in `src/`.

### E.1 Contact form

| | |
|---|---|
| **Purpose** | Visitors send a message to the team |
| **Page** | `/contact-us/` and `/ar/contact-us/` |
| **Component** | `ContactForm` in `src/views/contact/ContactPage.jsx` |
| **Copy (labels, errors)** | `FORM` in `src/views/contact/contactContent.en.js` / `contactContent.ar.js` |
| **Endpoint** | `POST /api/contact` (JSON) via `postForm` in `src/site/api.js` |
| **Backend handler** | `server/index.js` |
| **Storage** | None. The message is only emailed; nothing is saved |

**Fields**

| Name | Label (EN) | Type | Required | Client rules | Server rules |
|---|---|---|---|---|---|
| `firstName` | First Name | text | Yes | not empty | not empty; trimmed, max 80 chars |
| `lastName` | Last Name | text | Yes | not empty | not empty; max 80 |
| `email` | Email | email | Yes | not empty; matches `/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/` | same regex; max 200 |
| `phone` | Mobile Number | tel | Yes | not empty; matches `/^\+?[\d\s().-]+$/`; 7–15 digits | same rules; max 40 |
| `subject` | Subject | text | No | — | max 200 |
| `message` | Message | textarea | No | — | max 5000 |
| `website` | (hidden honeypot) | text | — | invisible to people | if filled → treated as a bot |
| `turnstileToken` | (hidden) | — | When Turnstile is on | from the Turnstile widget | verified with Cloudflare |
| `lang` | (hidden) | — | — | page language | `ar` or `en` |

**Client error messages (English)** — `FORM.errors` / `FORM.summary`:

- First name empty: "Please enter your first name."
- Last name empty: "Please enter your last name."
- Email empty: "Please enter your email address."; bad format: "Please enter a valid email address, like name@example.com."
- Phone empty: "Please enter your mobile number."; bad format: "Please enter a valid phone number (digits, spaces and + only)."
- Summary under the button: "Please check the highlighted fields."

Errors show after a field is left (blur) or after a submit attempt; the first invalid field receives focus.

**Email**

| | |
|---|---|
| Service | SMTP via Nodemailer (`server/index.js`) |
| SMTP settings | `SMTP_HOST`, `SMTP_PORT` (default 587), `SMTP_SECURE` (default true only for port 465), `SMTP_USER`, `SMTP_PASS` |
| From | `MAIL_FROM`, or `SMTP_USER` when empty; sent with the display name "My Wellness My Future" (`sender()` in `server/emails.js`) |
| To | `MAIL_TO` (one address or several, comma-separated) |
| Reply-To | The visitor: `"<First Last>" <visitor email>` |
| CC / BCC | None |
| Subject | `New message: <subject>`, or `New message from <First Last>` when the subject is empty (`contactMail`, `server/emails.js`) |
| Template | HTML: navy header "My Wellness My Future / New message from the website", title (subject), visitor's message in a highlighted box, details table (Name, Email, Phone, Subject, Language, Received in UAE time), "Reply to <first name>" button (`mailto:`), footer note. Plain text: the same information as lines. Arabic text aligns right (`dir="auto"`). No images |
| Confirmation email to the visitor | **Not sent** |

**Spam protection**

- Cloudflare Turnstile (hidden, `appearance: 'interaction-only'`, `src/site/Turnstile.jsx`); token verified server-side with `https://challenges.cloudflare.com/turnstile/v0/siteverify`. Active only when both Turnstile keys are set.
- Honeypot field `website`: if filled, the server answers success and sends nothing.
- Rate limit: 5 sends per visitor IP per 10 minutes (in memory).
- Request size limit: 20 KB.

**Responses the visitor can see**

| Situation | HTTP | API body | Message shown (EN) |
|---|---|---|---|
| Sent | 200 | `{ ok: true }` | Thank-you panel: "Thank you, we'll be in touch soon" / "Your message has reached us…" / "Send another message" |
| Honeypot filled | 200 | `{ ok: true }` | Thank-you panel (nothing sent) |
| Turnstile token not ready yet (client) | — | — | "One moment, we're running a quick security check. Please press Send again." |
| Invalid fields (server) | 422 | `{ ok:false, error:"invalid", fields:[…] }` | Field errors + "Please check the highlighted fields." |
| Turnstile failed | 403 | `{ ok:false, error:"captcha" }` | "The security check didn't go through. Please try it again." |
| Too many sends | 429 | `{ ok:false, error:"too_many" }` | "You've sent several messages in a short time. Please try again in a few minutes." |
| SMTP not configured | 503 | `{ ok:false, error:"not_configured" }` | "Sorry, your message couldn't be sent. Please try again, or email us directly." |
| SMTP error | 502 | `{ ok:false, error:"send_failed" }` | same generic message |
| Body too large / bad JSON | 413 / 400 | `too_large` / `bad_request` | same generic message |
| Network failure | — | — | same generic message |

**Flow**

```
Visitor presses Send
  │
  ├─ 1. Browser validation (ContactPage.jsx check())
  │     fail → field errors, focus first invalid field, nothing sent
  │
  ├─ 2. Turnstile token present? (only if /api/config returned a site key)
  │     no  → "One moment, we're running a quick security check…"
  │
  ├─ 3. POST /api/contact  {fields, website, lang, turnstileToken}
  │     production: Caddy → 127.0.0.1:3001 (Caddyfile)   dev: next.config.mjs rewrite
  │     network error → generic error message
  │
  ├─ 4. server/index.js
  │     a. body > 20 KB → 413 · invalid JSON → 400
  │     b. honeypot filled → 200 (nothing sent)
  │     c. field validation → 422
  │     d. Turnstile siteverify (8 s timeout) → 403 on failure
  │     e. rate limit (5 / 10 min / IP) → 429
  │     f. SMTP not configured → 503
  │     g. nodemailer sendMail(from, to MAIL_TO, replyTo visitor, subject, html, text)
  │        error → 502
  │
  └─ 5. 200 → thank-you panel (focus moves to its heading).
        On any failure the Turnstile token is reset for the next try; typed values are kept.
```

### E.2 Footer join field

| | |
|---|---|
| **Purpose** | Visitor leaves an email to "join the community" |
| **Page** | Every page (footer) |
| **Component** | `JoinForm` in `src/components/Footer/Footer.jsx` (copy in its `COPY` object) |
| **Endpoint** | `POST /api/join` via `postForm` (`src/site/api.js`) |
| **Storage** | None; the signup is only emailed |

**Fields**

| Name | Label | Type | Required | Client rule | Server rule |
|---|---|---|---|---|---|
| `email` | "Email address" (visually hidden), placeholder "Enter your email" | email | Yes | `/^[^\s@]+@[^\s@.]+(\.[^\s@.]+)*\.[a-z]{2,}$/i` | `/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/`, max 200 |
| `website` | hidden honeypot | text | — | — | filled → treated as a bot |
| `lang` | hidden | — | — | — | `ar` or `en` |

**Email**

| | |
|---|---|
| From / To | Same as the contact form (`MAIL_FROM` or `SMTP_USER` → `MAIL_TO`) |
| Reply-To | The new member's email |
| Subject | `New community signup` |
| Template | Same layout: "Community signup" header, "Someone joined the community", Email / Language / Received table, "Write to them" button; plain-text version |
| Confirmation email to the visitor | **Not sent** |

**Spam protection:** honeypot, rate limit (5 / 10 min / IP), 20 KB size limit. **No Turnstile** on this form.

**Messages (EN):** empty → "Add your email to join."; invalid → "That address looks incomplete."; sent → "Thank you, you're on the list."; 429 → "Too many tries. Please wait a few minutes."; any other failure → "Sorry, that didn't go through. Please try again." The field shakes on error; states: idle → sending → done / error.

**Flow:** client check → `POST /api/join` → (size, honeypot, email check → 422, rate limit → 429, SMTP configured → 503, send → 502 on error) → 200 → "Thank you, you're on the list."

### E.3 Buttons that are not forms

These look like sign-up or booking actions but **do not submit anything**; they are links:

- Membership plan buttons ("Get Started", "Join Membership"): `href="#contact"`, which scrolls to the footer (`Membership.jsx`).
- "Book a consultation" (Promise, Programs, Events, Dimension, Post CTA): links to `#contact` (the footer) — not the Contact page.
- Footer "Join the community": opens `https://mywellnessmyfuture.com/join-us/` in a new tab, which Caddy redirects to `/#membership`.

### E.4 Backend endpoints vs forms

| Endpoint | Used by |
|---|---|
| `POST /api/contact` | Contact form |
| `POST /api/join` | Footer join field |
| `GET /api/config` | Contact form (fetches the Turnstile site key) |
| `GET /api/health` | No form; Railway health check (`railway.toml`) |

No form posts to a missing endpoint, and no endpoint is unused.

---

## F. Backend & API

### Technology & architecture

- One file, `server/index.js`: Node's built-in `node:http` server (no framework), ES modules, Nodemailer for SMTP. Templates in `server/emails.js`.
- Listens on `API_PORT` (default 3001). In production it runs inside the same container as Caddy and is reached only through Caddy's `/api/*` proxy (`Caddyfile`).
- Settings are read from `server/.env` when present (`process.loadEnvFile`), otherwise from the environment. Values are trimmed and stray quotes removed (`env()`).
- No database, no ORM, no models: **storage = none**.

### Request processing order (inside the single request handler)

1. Normalise the path (a trailing slash is removed: `/api/contact/` = `/api/contact`).
2. CORS: if the `Origin` is in `ALLOWED_ORIGINS`, add `Access-Control-Allow-Origin`.
3. `OPTIONS` → 204 preflight (`POST`, `Content-Type`, max-age 86400).
4. `GET /api/health`, `GET /api/config`.
5. Route lookup → 404; wrong method → 405.
6. Read JSON body (20 KB cap) → 413 / 400.
7. Honeypot → 200.
8. Validation → 422; Turnstile (contact only) → 403.
9. Rate limit → 429.
10. SMTP check → 503; send → 200 or 502.

All responses are JSON with `Cache-Control: no-store`.

### Endpoints

| Method | Path | Request body | Responses |
|---|---|---|---|
| GET | `/api/health` | — | 200 `{ ok: true, mail: <SMTP configured>, turnstile: <keys set> }` |
| GET | `/api/config` | — | 200 `{ turnstileSiteKey: <site key or null> }` |
| POST | `/api/contact` | `{ firstName, lastName, email, phone, subject?, message?, website, lang, turnstileToken }` | 200 `{ok:true}`; 400 `bad_request`; 403 `captcha`; 413 `too_large`; 422 `invalid` + `fields`; 429 `too_many`; 502 `send_failed`; 503 `not_configured` |
| POST | `/api/join` | `{ email, website, lang }` | 200; 400; 413; 422 (`fields:["email"]`); 429; 502; 503 |
| OPTIONS | any | — | 204 |
| any other | — | — | 404 `{ok:false, error:"not_found"}`; 405 `{ok:false, error:"method"}` with `Allow: POST` |

### Helpers

| Function | File | Purpose |
|---|---|---|
| `env(name, fallback)` | `server/index.js` | Read a setting, trimmed, without stray quotes |
| `contactFields(body)` | `server/index.js` | Trim/limit fields, list invalid ones |
| `humanCheck(token, ip)` | `server/index.js` | Cloudflare Turnstile verification (8 s timeout) |
| `tooMany(ip)` | `server/index.js` | In-memory rate limit, 5 per 10 minutes |
| `readJson(req)` | `server/index.js` | Body reader with 20 KB cap |
| `contactMail`, `joinMail`, `sender`, `escape`, `oneLine` | `server/emails.js` | Build emails; escape HTML; strip line breaks from headers |

### Turnstile keys by environment

When `NODE_ENV` is not `production` and `TURNSTILE_LOCAL` is not `real`, the backend replaces the real keys with Cloudflare's public **test keys**, which pass on any domain (so local development works). Production (`NODE_ENV=production`, set in the `Dockerfile`) uses the real keys.

### External APIs

Cloudflare Turnstile `siteverify` and the SMTP server configured by `SMTP_HOST`. No others.

---

## G. Environment Variables & Configuration

### Variables

| Variable | Read in | Purpose | Required | Default | Safe example |
|---|---|---|---|---|---|
| `SMTP_HOST` | `server/index.js` | SMTP server | Yes (for email) | — | `mail.example.com` |
| `SMTP_PORT` | `server/index.js` | SMTP port | No | `587` | `587` |
| `SMTP_SECURE` | `server/index.js` | TLS from the start (`true`) or STARTTLS (`false`) | No | `true` only if port is 465 | `false` |
| `SMTP_USER` | `server/index.js` | SMTP login; also the default sender | Yes | — | `noreply@example.com` |
| `SMTP_PASS` | `server/index.js` | SMTP password | Yes | — | `<password>` |
| `MAIL_TO` | `server/index.js` | Recipient(s) of form emails | Yes | — | `team@example.com` |
| `MAIL_FROM` | `server/index.js` | Sender address | No | `SMTP_USER` | `noreply@example.com` |
| `CLOUDFLARE_TURNSTILE_SITE_KEY` | `server/index.js` | Turnstile public key (sent to the page via `/api/config`) | No (Turnstile off if empty) | — | `<site key>` |
| `CLOUDFLARE_TURNSTILE_SECRET_KEY` | `server/index.js` | Turnstile secret | No (pair with the site key) | — | `<secret key>` |
| `TURNSTILE_LOCAL` | `server/index.js` | `real` = use the real keys outside production | No | (test keys locally) | `real` |
| `API_PORT` | `server/index.js`, `next.config.mjs`, `Caddyfile` | Backend port | No | `3001` | `3001` |
| `ALLOWED_ORIGINS` | `server/index.js` | Cross-origin sites allowed to call the API | No | `http://localhost:3000` | `http://localhost:3000` |
| `NODE_ENV` | `server/index.js` | `production` switches Turnstile to the real keys | Set by `Dockerfile` | — | `production` |
| `PORT` | `Caddyfile` | Port Caddy listens on | Set by the host (Railway) | `8080` | `8080` |
| `NEXT_PUBLIC_API_URL` | `src/site/api.js` | Base URL for API calls from the browser | No | `''` (same origin) | `http://localhost:3001` |

**Where they come from:** backend variables from `server/.env` (local, git-ignored) or the hosting platform's variables; `server/.env.example` is the committed template. `PORT` comes from the host; `NODE_ENV` from the `Dockerfile`.

**Public bundle:** only `NEXT_PUBLIC_API_URL` can end up in the frontend JavaScript (Next.js inlines `NEXT_PUBLIC_*` at build time). It is not set in production. The Turnstile **site key** reaches the browser at runtime through `/api/config` (it is designed to be public). No secret is sent to the browser.

### Configuration files

| File | Controls |
|---|---|
| `next.config.mjs` | `trailingSlash`, unoptimised images; `output: 'export'` for builds; `/api/*` → `localhost:${API_PORT}` rewrite on the dev server only |
| `jsconfig.json` | `@/*` → `src/*` import alias |
| `.oxlintrc.json` | Linter rules |
| `server/.env.example` | Backend settings template |
| `Dockerfile` | Image build (see [K](#k-deployment--hosting)) |
| `start.sh` | Process supervision in the container |
| `Caddyfile` | Static serving, `/api` proxy, redirects, caching, headers, 404 |
| `railway.toml` | Railway build and health check |
| `.gitignore`, `.dockerignore` | Exclude dependencies, builds and every `.env`/`.env.*` (except `.env.example`) |
| `.gitattributes` | LF line endings for `*.sh` |

---

## H. SEO & Performance

### Titles and descriptions (`PAGE_META` in `src/site/meta.js`)

| Page | Title (EN) |
|---|---|
| Home | My Wellness My Future — Wellness is a way of living |
| About | About Us — My Wellness My Future |
| Programs | Programs & Services — My Wellness My Future |
| Categories | Wellness Categories — My Wellness My Future |
| Events | Events & Campaigns — My Wellness My Future |
| Blog | Blog — My Wellness My Future |
| Contact | Contact Us — My Wellness My Future |
| Dimension pages | `<Dimension name> — My Wellness My Future` (`titleWithBrand`); EN description from `DIMENSION_DESCRIPTIONS`, AR from the page's lead text |
| Posts | Post title + brand; description = post excerpt; Open Graph type `article` |

Each page also has an English and Arabic description in `PAGE_META`.

### Canonical, hreflang, Open Graph

`buildMetadata` (`src/site/meta.js`): canonical URL, alternates `en`, `ar`, `x-default` (English), Open Graph (type, url, title, description, site name, locale `en_AE`/`ar_AE`). An Open Graph image is set for home (`/hero/tree-loop-poster.webp`), dimension pages and posts. Twitter-card tags, `metadataBase` and a default OG image for the other pages: **Not identified in the source code**.

### Sitemap & robots

- `src/app/sitemap.js`: 68 URLs — the 7 pages, 10 dimension pages and 17 posts, each in English and Arabic, with language alternates; posts carry `lastModified`. Every URL corresponds to a generated route (checked against `PATHS`, `DIMENSION_SLUGS`, `posts.en.js` and `slugParams`).
- `src/app/robots.js`: allow everything; sitemap `https://mywellnessmyfuture.com/sitemap.xml`.

### Structured data & analytics

- Structured data (JSON-LD / schema.org): **Not identified in the source code**.
- Analytics and tracking: **Not identified in the source code** (searched for Google Analytics/Tag Manager, Meta Pixel, Plausible, Clarity, Hotjar and others).

### Icons & viewport

`favicon.svg` only (`RootLayout.jsx`); no apple-touch-icon or web manifest. Viewport: `device-width`, initial scale 1, theme colour `#131c2b` (`RootLayout.jsx`).

### Performance techniques

| Technique | Where |
|---|---|
| Static pre-rendering of all 68 pages | `output: 'export'` |
| Animation code loaded after the page (dynamic `import()`) | `HomePage.jsx`, `PageShell.jsx` |
| Per-route CSS (each route imports only its own view) | `src/app/**/page.jsx` |
| All images WebP; `loading="lazy"` below the fold; `fetchPriority="high"` on hero/featured images | `public/`, components |
| Hero video only on desktop (`<source media>`); 71 KB portrait still on phones | `Hero.jsx` |
| Logo preloaded | `src/app/(en)/page.jsx` |
| Audio `preload="none"`; YouTube loads only on click | `PostPage.jsx`, `VideoCard.jsx` |
| Fonts self-hosted (@fontsource); Arabic font limited to Arabic characters | `index.css`, `arabic.css` |
| Footer meadow painted in a Web Worker | `meadowWorker.js` |
| Vine drawn once; only its opacity changes on scroll | `vine.js` |
| Long-term caching of hashed build files (1 year), media (30 days); HTML `no-cache` | `Caddyfile` |
| zstd/gzip compression | `Caddyfile` |

Caching gap: the `@media` cache rule in `Caddyfile` does not list `/services/`, `/testimonials/`, `/faq/` or the two root-level images, so those are served without the 30-day cache header.

---

## I. Security

### Input validation & sanitisation

- Server re-validates every field and caps lengths (`server/index.js`).
- All values inserted into the HTML email are escaped (`escape`, `server/emails.js`); header values (subject, reply-to name) have line breaks removed (`oneLine`) to prevent header injection.

### API protection

| Measure | Status |
|---|---|
| Rate limit (5 / 10 min / IP, in memory) | Implemented — resets on restart; keyed on the first `X-Forwarded-For` value, which a client can set itself, so it can be bypassed |
| Request size limit (20 KB) | Implemented |
| Honeypot | Implemented (both forms) |
| Cloudflare Turnstile | Implemented on the contact form only |
| CORS | Allow-list (`ALLOWED_ORIGINS`); not needed in production (same origin) |
| Authentication / authorization | Not applicable (no accounts) |

### Headers

Caddy sets `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin` and removes the `Server` header (`Caddyfile`). **Content-Security-Policy, HSTS, X-Frame-Options and Permissions-Policy: Not identified in the source code.** `auto_https off` in the Caddyfile: TLS is expected to be terminated by the hosting platform.

### Secrets

- Secrets are read from environment variables only; none are hard-coded. The Turnstile **site key** is public by design.
- **Secret files present on disk (values not shown):** `server/.env`, `server/.env.backup` and `server/.env.production` exist in the working copy and contain real credentials. All three are excluded from git (`.gitignore`: `.env`, `.env.*`) and from the Docker image (`.dockerignore`). `.env.backup` and `.env.production` are leftovers that can be deleted once their values are stored in the hosting platform.

### Privacy

- Form submissions are not stored; they exist only in the recipient's mailbox.
- No analytics or tracking cookies (**Not identified in the source code**).
- Third parties contacted by visitors' browsers: Cloudflare (Turnstile, contact page), YouTube (`youtube-nocookie.com`, only after clicking play), and the old WordPress site for blog audio files.
- Terms of use and Privacy policy links are placeholders (`href="#"`, `Footer.jsx`): no privacy policy page exists.

---

## J. Dependencies

### Frontend (`package.json`)

| Package | Version | Used for |
|---|---|---|
| `next` | 16.5.1 | Framework, routing, metadata, static export; `next/navigation` (`usePathname`) in `Navbar.jsx` |
| `react`, `react-dom` | 19.3.1 | UI; `preload` from `react-dom` in the home route files |
| `gsap` | 3.15.1 | All scroll/entrance animation (`src/motion/*`); also `Membership.jsx`, `Preloader.jsx` |
| `lenis` | 1.3.27 | Smooth scrolling (`src/motion/runtime.js`) |
| `lucide-react` | 1.78.0 | Icons (~20 files) |
| `@fontsource-variable/manrope` | 5.3.0 | Body font (`src/index.css`) |
| `@fontsource/cormorant-garamond` | 5.3.0 | Serif headings (`Hero.css`, `Approach.css`, `page.css`) |
| `@fontsource-variable/cairo` | 5.3.1 | Arabic font (`src/i18n/arabic.css`) |
| `@fontsource/barlow` | 5.3.0 | **Not imported anywhere** (unused) |
| `@fontsource/instrument-serif` | 5.3.0 | **Not imported anywhere** (unused) |

Dev: `oxlint` 1.94.0 (linter), `@types/react` and `@types/react-dom` 19.3.0 (editor hints only).

### Backend (`server/package.json`)

| Package | Version | Used for |
|---|---|---|
| `nodemailer` | 10.6.5 | Sending form emails over SMTP |

### Tooling

- Linter: oxlint (`npm run lint`, `.oxlintrc.json`).
- Formatter: **Not identified in the source code**.
- Tests: **none** (no test framework, test files or test script).
- CI: **none** (no `.github/` workflows).
- TypeScript: not used.

---

## K. Deployment & Hosting

### Commands

| Command | Runs | Does |
|---|---|---|
| `npm install` | — | Install frontend dependencies |
| `npm install --prefix server` | — | Install backend dependencies |
| `npm run dev` | `next dev --webpack` | Dev server (default port 3000); proxies `/api/*` to `localhost:3001` |
| `npm run api` | `npm --prefix server run dev` → `node --watch index.js` | Backend on port 3001, restarts on file changes |
| `npm run build` | `next build --webpack` | Static site in `out/` |
| `npm start` | `npx serve out` | Serve `out/` locally (`serve` is downloaded by npx; it is not a dependency). No backend: forms do not work this way |
| `npm run lint` | `oxlint` | Lint |

`--webpack` is used because Turbopack hangs on this project's folder (`README.md`).

### Hosting platform

**Railway**, verified from `railway.toml` and git history (commit `9e49134`, "Add Railway config"):

- Build: `Dockerfile`.
- Health check: `/api/health` (120 s timeout); a deploy only goes live when it answers.
- Restart policy: on failure, up to 10 retries.

### Docker image (`Dockerfile`)

1. **build** (`node:24-alpine`): `npm ci`, `npm run build` → `/app/out`.
2. **api** (`node:24-alpine`): `npm ci --omit=dev` in `/app/server` (nodemailer).
3. **runtime** (`node:24-alpine` + `apk add caddy`): copies the Caddyfile, `out/` → `/srv`, the server files and its `node_modules`, `start.sh`; sets `NODE_ENV=production`; runs `sh start.sh`.

`start.sh` starts `node server/index.js` and `caddy run`, and exits with an error if either process stops, so the platform restarts the container.

### Production requirements

- Node 24 (in the image); Caddy 2 (Alpine package).
- Environment variables: `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS`, `MAIL_TO`, optionally `MAIL_FROM`, `CLOUDFLARE_TURNSTILE_SITE_KEY`, `CLOUDFLARE_TURNSTILE_SECRET_KEY`. `PORT` is supplied by Railway; `NODE_ENV` by the Dockerfile.
- Cloudflare Turnstile: the live domain and the Railway domain must be in the widget's hostname list.

### Deployment checklist

1. Code merged into the branch Railway deploys. (`main` does not yet contain the Next.js version; which branch Railway watches is **Not identified in the source code**.)
2. Railway variables set (no quotes around values).
3. Turnstile hostnames include the production domain(s).
4. Deploy; check `https://<domain>/api/health` returns `{"ok":true,"mail":true,"turnstile":true}`.
5. Submit the contact form once and confirm the email arrives (check the spam folder).
6. Confirm old WordPress URLs redirect (e.g. `/faqs/`).

---

## L. Maintenance & Troubleshooting

### Where to edit

| Change | File |
|---|---|
| Home hero text | `src/components/Hero/Hero.jsx` (`COPY`) |
| Philosophy / Promise / Mission / Vision | `src/components/Approach/approachContent.en.jsx` / `.ar.jsx` |
| Home service cards | `src/components/Services/servicesContent.en.js` / `.ar.js` |
| Testimonials (names, quotes, YouTube IDs) | `src/components/Testimonials/testimonialsContent.en.js` / `.ar.js` |
| Membership prices and benefits | `src/components/Membership/membershipContent.en.js` (prices; `.ar.js` reuses them) |
| FAQs | `src/components/Faq/faqContent.en.js` / `.ar.js` |
| Contact info, address, map, socials, footer links | `src/components/Footer/footerContent.en.js` / `.ar.js` |
| Inner page text | `src/views/<page>/<page>Content.en.js` / `.ar.js` |
| Dimension pages | `src/views/dimension/content/<id>.js` and `content/ar/<id>.js` |
| Blog posts | `src/views/blog/posts.en.js`; Arabic `posts.ar.a/.b/.c.js` |
| Page titles & descriptions | `src/site/meta.js` |
| Page URLs | `src/site/paths.js` |
| Email templates | `server/emails.js` |
| Contact form labels & messages | `src/views/contact/contactContent.en.js` / `.ar.js` |
| Colours, global styles | `src/index.css`, `src/light.css`; component CSS next to each component |
| Images | `public/` (WebP) |

### How to add…

- **A page:** create the view in `src/views/<name>/` (`'use client'`, text via `useContent`); add the path to `src/site/paths.js` and title/description to `src/site/meta.js`; add `src/app/(en)/<path>/page.jsx` and `src/app/(ar)/ar/<path>/page.jsx` (copy an existing one); add it to `src/app/sitemap.js` via `PATHS` (automatic for `PATHS` entries). (Matches `README.md`.)
- **A section:** a component (with its CSS and content files) imported by the page view; use `data-rise` / `data-blur-words` attributes for the standard reveals.
- **A component:** in `src/components/` (shared) or next to its view; import its CSS only from that component.
- **An API endpoint:** add a branch in the request handler of `server/index.js` (route table `{ '/api/contact': 'contact', '/api/join': 'join' }`) and, if it sends email, a template in `server/emails.js`; call it with `postForm` from `src/site/api.js`.

### Known limitations, inconsistencies and unused code

| Item | Where |
|---|---|
| FAQ answer names plans "Free, Plus, and VIP"; the plans are Free, Premium, VIP | `src/components/Faq/faqContent.en.js` |
| VIP "ideal for" differs between home and Programs | `membershipContent.en.js` vs `programsContent.en.js` |
| Terms of use / Privacy policy links are placeholders | `Footer.jsx` |
| "Book a consultation" and plan buttons go to `#contact` (footer), not the Contact page | various |
| Two posts without a category never appear under a filter | `programs-services-1`, `events-campaigns-1` in `posts.en.js` |
| Blog audio files still hosted on the old WordPress site | `posts.en.js` (`MP3`) |
| Magnetic-button code has no targets | `src/motion/micro.js` |
| Unused exports | `LANGS` (`lang.js`), `useIsAr` (`LangProvider.jsx`) |
| Unused packages | `@fontsource/barlow`, `@fontsource/instrument-serif` |
| Unused asset | `public/hero/poster.webp` |
| Empty folder | `src/components/Offer/` |
| Out-of-date files | `SITE_PROMPT.md` (describes the Vite version); `dist/` (old build, ignored) |
| Stale comments | `src/site/api.js` and `README.md` say to set `NEXT_PUBLIC_API_URL` for local development; `next.config.mjs` now proxies `/api` on the dev server, so it is not needed. `src/motion/runtime.js` header mentions "App.jsx" (now `HomePage.jsx` / `PageShell.jsx`) |
| README omissions | Railway variable list omits `ALLOWED_ORIGINS`, `TURNSTILE_LOCAL`, `API_PORT` (all optional); Node version not stated |
| Engines mismatch | `server/package.json` says Node ≥ 24; `server/package-lock.json` records ≥ 22 |
| Rate limit in memory only, bypassable via `X-Forwarded-For` | `server/index.js` |
| Emails from the shared mail server can land in spam (deliverability depends on DNS: SPF/DKIM/DMARC, MX, reverse DNS) | external |
| No custom 404, no skip link, no structured data, no analytics | — |

### Troubleshooting

| Symptom | Cause | Fix |
|---|---|---|
| Contact form: "couldn't be sent" | Backend not running, SMTP variables missing, or SMTP rejected | Check `/api/health` (`mail: false` = variables missing); check the server log for `send_failed` |
| `POST /api/contact` 404 in development | Backend not running | Run `npm run api` alongside `npm run dev` |
| Turnstile shows "Unable to connect to website" / error 110200 / HTTP 400 from challenges.cloudflare.com | The page's hostname is not in the widget's hostname list | Add the domain in Cloudflare → Turnstile → widget → Hostnames |
| Turnstile fails only locally | Real keys used on localhost | Leave `TURNSTILE_LOCAL` unset (test keys are used automatically) or add `localhost` to the widget |
| Emails arrive in spam | Mail-server reputation / DNS | Mark as "Not spam"; fix MX, reverse DNS, DKIM; or use a transactional email service |
| Railway build fails at `npm ci` | `package-lock.json` out of sync with `package.json` | Run `npm install` with npm 11 and commit the lock file |
| Railway does not redeploy | Watched branch / repository connection | Check the service's Source settings |
| `/api/health` shows `turnstile: false` | Only one or neither key set | Set both Turnstile variables |
| `npm run build` hangs | Turbopack | Keep the `--webpack` flag |
| Values with quotes break settings | Quotes pasted into env values | Values are stripped of quotes by `env()`; on Railway enter them without quotes |

### Common commands

```bash
npm install && npm install --prefix server   # dependencies
npm run api                                  # terminal 1: backend :3001
npm run dev                                  # terminal 2: site :3000
npm run build                                # static build → out/
npm run lint                                 # lint
```

---

## M. External Services & Integrations

| Service | Purpose | Integrated in | Configuration | Required for the site to work |
|---|---|---|---|---|
| SMTP mail server | Sends form emails | `server/index.js` | `SMTP_*`, `MAIL_TO`, `MAIL_FROM` | For forms only |
| Cloudflare Turnstile | Bot check on the contact form | `src/site/Turnstile.jsx`, `server/index.js` | Two Turnstile keys; hostnames in Cloudflare | No (form works without it when keys are unset) |
| YouTube (`youtube-nocookie.com`) | Video testimonials | `src/components/Testimonials/VideoCard.jsx` | Video IDs in `testimonialsContent.*.js` | No |
| Google Maps (link) | Address link | `src/components/Footer/footerContent.en.js` | URL in content | No |
| Instagram, TikTok, Snapchat | Social links | `footerContent.en.js` | URLs in content | No |
| Old WordPress site (`mywellnessmyfuture.com/wp-content/uploads/…`) | Blog audio MP3 files | `src/views/blog/posts.en.js` | URLs in content | For blog audio only |
| everlastwellness.com | Footer credit link | `Footer.jsx` | — | No |
| Railway | Hosting | `railway.toml`, `Dockerfile` | Service variables | Yes (production) |
| Caddy | Web server + API proxy | `Caddyfile`, `Dockerfile` | — | Yes (production) |
| Fontsource (npm packages, self-hosted) | Fonts | CSS imports | — | Yes (bundled at build) |

No payment provider, analytics, maps API, CDN or app-store integration was identified in the source code.

---

## N. Implementation Status Summary

| Feature | Status |
|---|---|
| 7 main pages + 10 dimension pages + 17 posts, English & Arabic (68 pages) | Implemented |
| Static export + Caddy hosting + Railway config | Implemented |
| Navbar (desktop + mobile), language switch, active link | Implemented |
| Page-transition curtain, intro loader | Implemented |
| Hero (desktop video / phone still), pin & shrink | Implemented |
| Scroll reveals, pinned Promise section, smooth scrolling | Implemented |
| Vine (desktop) and footer meadow | Implemented |
| Services, Testimonials (video), Membership (price switch), FAQ | Implemented |
| Swipeable rows on phones | Implemented |
| Blog listing: category filter, load more | Implemented |
| Blog search | Not implemented |
| Blog post: audio, related posts, prev/next | Implemented |
| Contact form → email (validation, Turnstile, honeypot, rate limit) | Implemented |
| Footer join field → email | Implemented |
| Confirmation email to visitors | Not implemented |
| Storing submissions | Not implemented |
| Membership sign-up / payment | Not implemented (buttons link to `#contact`) |
| Magnetic buttons | Partially implemented (code without targets) |
| Accounts / authentication | Not implemented |
| SEO: titles, descriptions, canonical, hreflang, Open Graph, sitemap, robots | Implemented |
| Twitter cards, structured data, web manifest | Not implemented |
| Analytics | Not implemented |
| Custom 404 page | Not implemented (Next.js default) |
| Terms / Privacy pages | Not implemented (placeholder links) |
| Skip-to-content link | Not implemented |
| Content-Security-Policy / HSTS headers | Not implemented |
| Automated tests / CI | Not implemented |
