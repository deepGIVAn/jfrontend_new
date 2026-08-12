# PageSpeed optimization learnings (jeromejoseph.com)

Practical notes from re-implementing the homepage performance plans (A–E) on the Remix + Vite stack after the post-revert `/media/` reel layout. Use this as a playbook for the next PSI pass or when porting patterns to GBA / other sites.

**Skipped on purpose:** GTM / gtag consolidation and GTM preconnect (Fix 4 / Fix 9). Third-party tags still dominate lab scores; app-side work alone will not push mobile Performance to 90+.

---

## 1. Core principles that actually moved the needle

| Principle | Why it matters |
|---|---|
| **LCP must not wait on JS** | Framer Motion / GSAP that start at `opacity: 0` hide SSR text. With JS delayed or disabled, LCP never paints. Prefer CSS transform-only entrance (keep `opacity: 1`). |
| **Videos are usually the heaviest cost** | Multi‑MB reels dwarf JS/CSS. Serve sized `_sm` encodings, use a real poster, `preload="none"`, and **tap-to-play on mobile** instead of muted autoplay. |
| **Idle / intersection before “nice-to-have” JS** | Swiper CSS, GSAP sections, chat (`Main`), BookPopup — all fine after first paint via `requestIdleCallback` + `React.lazy`. |
| **One shared GSAP module** | Dynamic `import("gsap")` then calling `gsap.registerPlugin` on the wrong binding causes `registerPlugin is not a function` and broken scroll sections. |
| **Sized images + explicit dimensions** | Display-sized AVIFs (`*-400`, `logo-240`, `dp-80`) + `width`/`height` cut bytes and CLS. |
| **Self-host critical font bytes** | Preload latin Inter woff2; keep a metric-matched `Inter Fallback` so swap does not shift layout. Fontsource still covers other unicode ranges. |
| **Edge cache ≠ app cache** | Vite can set Cache-Control in dev/preview; production must set the same classes of headers on **nginx** (or CDN) or PSI still sees “efficient cache lifetimes” failures. |

---

## 2. What we shipped (map to code)

### Plan A — Hero SSR-visible + mobile video

- **Files:** `app/components/homepage/Herosection.jsx`, `app/tailwind.css` (`.hero-line`), `app/routes/_index.jsx`
- Static H1 / tagline / CTAs + CSS `hero-line` (transform only).
- Desktop: idle / visible muted autoplay of `/media/reel_new_*_sm.webm|.mp4`.
- Mobile: poster button → tap-to-play; no webm until tap.
- Poster: `/images/reel-poster-720.avif` (not the full hero AVIF).
- Generated with `ffmpeg-static` from `public/media/reel_new_*.webm`.

**Verify:** disable JS → hero text visible; mobile Network → no `.webm` until tap.

### Plan B — Shared GSAP

- **Files:** `app/lib/gsap.js`, `Globalpresence.jsx`, testimonials, `vite.config.js` `optimizeDeps.include`
- Register `ScrollTrigger` once behind `typeof window !== "undefined"`.
- Import `{ gsap } from "../../lib/gsap"` everywhere instead of ad-hoc dynamic imports.

**Verify:** clean console on homepage load; map / presence animations still fire.

### Plan C — A11y / Agentic

- BookPopup: `aria-labelledby` / `aria-describedby`, focus trap, restore focus on close; `(Optional)` → `text-gray-600`.
- `SectionTitleH4` → `motion.h2` (site-wide section titles).
- Do not override visible CTA text with a redundant `aria-label`.

### Plan D — Fonts + image weight

- Copy latin Inter woff2 → `public/fonts/`, preload in `app/root.jsx`.
- `@font-face` `Inter Fallback` with `size-adjust` / ascent overrides in `tailwind.css`.
- Sharp-generated AVIFs; point `books.js`, Header, WavingBot, ThoughtLeadership, Whychoose at sized assets + dims.

### Plan E — First-paint JS/CSS split

- `Homepage.jsx` `BelowFold` idle gate around Swiper/GSAP sections.
- `LazyBot.jsx` shell in `WebLayout` so `Main` (~55 KB+ chunk) is not on the initial graph; open via click / `?chat=open` / `sessionStorage` `cara-open`.
- **UI note:** LazyBot chrome must match Main’s button (`min-w`, `whitespace-nowrap`) or “CARA AI” wraps on large breakpoints.

---

## 3. Asset pipeline (repeatable commands)

DevDeps used: `sharp`, `ffmpeg-static`.

```bash
# Example: sm reel (720p-ish, smaller bitrate)
ffmpeg -i public/media/reel_new_1.webm \
  -vf "scale=-2:720" -c:v libvpx-vp9 -crf 33 -b:v 0 -an \
  public/media/reel_new_1_sm.webm

ffmpeg -i public/media/reel_new_1.webm \
  -vf "scale=-2:720" -c:v libx264 -crf 26 -preset slow -an -movflags +faststart \
  public/media/reel_new_1_sm.mp4

# Poster frame → AVIF
ffmpeg -ss 00:00:01 -i public/media/reel_new_1.webm -frames:v 1 /tmp/poster.png
# then sharp → public/images/reel-poster-720.avif

# Display-sized stills
npx sharp-cli -i public/images/jerome_book.avif -o public/images/jerome_book-400.avif resize 400
```

Prefer WebM + MP4 fallback in `<source>` order; keep originals for editing, ship `_sm` for the page.

---

## 4. Caching — what “cache” means here

### App / Vite (local + preview)

`vite.config.js` includes `staticAssetCachePlugin` that sets:

```http
Cache-Control: public, max-age=31536000, immutable
```

for image/font extensions on the Vite middleware. That helps local PSI-ish checks; **it does not replace nginx**.

### Production (nginx / CDN) — rules of thumb

| Asset class | Suggested policy | Why |
|---|---|---|
| Hashed build assets (`/assets/*`, `/build/*`) | `public, max-age=31536000, immutable` | Filename changes every deploy |
| `/fonts/*.woff2`, sized AVIFs under `/images/` | long cache (`1y` or `30d`+) | Stable URLs; purge on rename |
| `/media/*_sm.webm\|mp4` | long cache | Same — version via filename |
| HTML / document routes | `no-cache` or short `max-age` + revalidate | Deploys must show immediately |
| API / authenticated | `private, no-store` | Never edge-cache user data |

Fingerprinting (hash in filename) is what makes `immutable` safe. Unhashed URLs should use shorter TTL or query busting when content changes.

### Browser vs lab

- Aggressive caching improves repeat visits and “efficient cache lifetimes” audits.
- First-load Lighthouse still downloads cold; **weight and JS scheduling** dominate that run — caching alone will not fix a 6 MB reel on first paint.

---

## 5. Patterns that bite (and the fix)

1. **Motion wrappers on LCP text** → CSS transform-only, or animate only after paint.
2. **Mobile autoplay video** → poster + tap; save battery and bytes.
3. **`lazy(() => import("gsap"))` + registerPlugin** → shared `app/lib/gsap.js`.
4. **Eager chat / Swiper on homepage** → LazyBot + BelowFold idle.
5. **Full-bleed source images for thumbnails** → resize with sharp; always set width/height.
6. **Google Fonts CSS** → self-host / fontsource; preload only the critical subset.
7. **Homepage page transition that blanks content** → disable on `/` (`shouldAnimate && !isHomepage`).
8. **LazyBot fixed pixel widths at `2xl` text size** → `min-w-*` + `whitespace-nowrap`.

---

## 6. Verification checklist

- [ ] JS disabled: hero headline and CTAs still visible.
- [ ] Mobile Network: no reel `.webm` until user taps play.
- [ ] Coverage / Network: Swiper / `Main` chunks not on initial homepage load.
- [ ] Console: no GSAP `registerPlugin` errors.
- [ ] Lighthouse: CLS &lt; 0.1 desktop; Accessibility naming for dialogs / buttons.
- [ ] Response headers on production: long cache on hashed static + media; HTML not immutable forever.
- [ ] Re-run PSI after deploy (lab variance is normal; compare trends, not one screenshot).

---

## 7. Expected score reality

Without consolidating GTM/gtag:

- Mobile Performance: often moves from ~38 toward ~70+ if video + LCP text + JS split are solid.
- Desktop: high 80s is realistic.
- Accessibility / Agentic: near green after Plan C naming / focus work.

Further gains usually need third-party tag discipline, CDN/video hosting (Mux / Cloudflare Stream), or critical-CSS — none of which were required once A–D landed FCP acceptably.

---

## 8. Related files

| Area | Path |
|---|---|
| Hero + reels | `app/components/homepage/Herosection.jsx` |
| Idle below-fold | `app/pages/Homepage.jsx` |
| Lazy chat | `app/components/bot/LazyBot.jsx`, `app/layouts/WebLayout.jsx` |
| GSAP | `app/lib/gsap.js` |
| Fonts / hero CSS | `app/root.jsx`, `app/tailwind.css` |
| Vite cache + optimizeDeps | `vite.config.js` |
| Jerome nginx (baseline) | `nginx.md` |
| Original audit checklist | historically `docs/jeromejoseph-performance-fix-list.md` (may live under `docs/` after moves) |
