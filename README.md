# My Wellness My Future

The site for mywellnessmyfuture.com. Next.js (App Router) with plain CSS,
GSAP and Lenis, in English and Arabic. Every page is built ahead of time
into static files. The only server code is a small backend in `server/`
that sends the contact and join forms by email.

## Commands

```sh
npm run dev     # local dev server: http://localhost:3000 (Arabic: /ar/)
npm run build   # static site in out/
npm start       # serve out/ locally
npm run lint    # oxlint
npm run api     # the forms backend: http://localhost:3001 (see below)
```

Both use webpack (`--webpack`): Turbopack hangs on this project's folder.

## Where things are

- `src/app/` holds the routes. `(en)/` is the English site at `/` and `(ar)/ar/` is the Arabic one at `/ar/`. The route files are tiny: they pick a page and its metadata. `[slug]` covers the ten dimension pages and the blog posts, which live at the root, as on the old WordPress site.
- `src/views/` holds one folder per page: the page component, its CSS, and its content as `*.en.js` / `*.ar.js`.
- `src/components/` holds the home page sections and the shared navbar, footer and buttons.
- `src/site/` holds the root layout, the inner-page shell, the URLs (`paths.js`) and the titles and descriptions (`meta.js`).
- `src/i18n/` holds the language code:
  - `useContent(en, ar)` picks this page's language.
  - `useLocalePath()` turns a path into this page's language.
  - `arabic.css` sets the Arabic fonts.
- `src/motion/` holds the scroll and entrance animations. They load in the browser after the page shows.
- `src/transition/` holds the curtain between pages.
- `server/` holds the forms backend (`index.js`, Node + Nodemailer).

## Adding a page

1. Add the page under `src/views/<name>/`. Make it a client component (`'use client'`) and use `useContent` for text.
2. Add its path to `src/site/paths.js` and its title and description to `src/site/meta.js`.
3. Add a route file in both `src/app/(en)/<path>/page.jsx` and `src/app/(ar)/ar/<path>/page.jsx`. Copy an existing one.

Import a page's CSS only from that page's own components: each route loads only the stylesheets of what it imports.

## The forms backend

`server/index.js` receives the two forms and emails them to the team over SMTP:

- `POST /api/contact` is the Contact page form. "Reply" in the email goes to the visitor.
- `POST /api/join` is the footer's email field.
- `GET /api/config` gives the page the Turnstile site key.
- `GET /api/health` returns `{"ok":true,"mail":true,"turnstile":true}` when everything is set up.

It checks every field again, drops spam bots (a hidden field only bots fill in), caps request size, and allows 5 sends per visitor per 10 minutes. The contact form also has Cloudflare Turnstile: the page shows the check, and the server confirms its token with Cloudflare before sending. Turnstile is on when both `CLOUDFLARE_TURNSTILE_SITE_KEY` and `CLOUDFLARE_TURNSTILE_SECRET_KEY` are set. Every address the site runs on (the domain, the Railway URL, `localhost`) must be in the widget's hostnames in Cloudflare.

**Settings** are in `server/.env`. Copy `server/.env.example` to `server/.env` and fill in the SMTP account and `MAIL_TO`. `.env` is git-ignored and never committed.

**Running it locally:**

1. Run `npm install --prefix server` once.
2. Run `npm run api` next to `npm run dev`.
3. Add `NEXT_PUBLIC_API_URL=http://localhost:3001` to `.env.local` at the project root, so the dev site posts to it.

## Deploy

Railway builds the `Dockerfile` (settings in `railway.toml`). It builds the site, then runs two processes in one container (`start.sh`):

- **Caddy** serves `out/` with the rules in `Caddyfile`: caching, redirects from old WordPress URLs, and `/api/*` passed on to the backend.
- **Node** runs `server/index.js` on port 3001, inside the container only.

On Railway, set the same names as `server/.env` under the service's **Variables**:

- `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS`
- `MAIL_TO`, `MAIL_FROM`
- `CLOUDFLARE_TURNSTILE_SITE_KEY`, `CLOUDFLARE_TURNSTILE_SECRET_KEY`

Without them the site still works, but the forms answer with an error. Changing them needs a restart, not a rebuild.

Each deploy is health-checked on `/api/health`, which goes through Caddy to the backend: a deploy only goes live once both are up.
