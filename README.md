# jeromejoseph.com frontend

The source is React (React Router 7, Vite, Tailwind). The live site is a **static HTML export**: the build writes one `.html` file per page into `out/`, and that folder is uploaded to the host. No Node server runs in production; `.htaccess` handles clean URLs, redirects, the 404 page and caching.

## Commands

| Command | What it does |
|---|---|
| `npm install --legacy-peer-deps` | Install dependencies |
| `npm run dev` | Local development server at http://localhost:5173 |
| `npm run build:html` | Build the static site into `out/` |
| `npm run lint` | ESLint |

## Publishing

1. `npm run build:html`
2. Upload the **contents** of `out/` (including the hidden `.htaccess`) to the site's `public_html` folder on Hostinger, replacing what is there.

The build reads blog posts, CMS landing pages, FAQs and testimonials from the backend API **at build time**. Content published in the admin panel appears on the site after the next build and upload. If the API cannot be reached, the build stops with an error instead of producing a broken site.

## How it fits together

- `react-router.config.js` turns on the static export (`ssr: false` + `prerender`).
- `scripts/prerender-paths.mjs` lists every page to write out: fixed routes, course pages, each blog post, each blog listing page and each CMS landing page.
- `scripts/build-static.mjs` runs after the build: it generates `.htaccess` and moves the result to `out/`.
- `app/data/redirects.csv` is the single list of permanent redirects (`from,to`). It becomes `RewriteRule` lines in `.htaccess`; rebuild after editing it. `node scripts/validate-redirects.mjs` checks it.
- Signed-in areas (`/dashboard`, `/admin/*`, `/order/*`, `/learning/*`, `/read-book/*`, payment pages, `/reset-password/*`) are not pre-rendered. They are served from `out/__spa-fallback.html` and rendered in the browser.
- The signed-in user is kept in the browser (`app/utils/clientSession.js`). Route guards (`clientLoader` in `app/routes/`) only control navigation; the backend API is what protects data, so every protected endpoint must check the token itself.
- An address with no page is answered with HTTP 404 and the site's not-found page.

## Configuration

`app/env.js` holds the API, chat API, avatar and PayPal client settings. Set `DEV = true` there to point a local build at local services.
