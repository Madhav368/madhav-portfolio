# Madhav Aggarwal — Portfolio

A production-ready personal portfolio for a software engineering intern candidate. Dark theme, glassmorphism, blue/violet accents, and motion on every section — built to load fast and read as a serious engineering artifact.

**Stack:** React 19 · Vite 8 · Tailwind CSS v4 · Framer Motion 12 · Lucide icons

---

## Quick start

```bash
npm install
npm run dev        # http://localhost:5173
```

| Script            | What it does                                                 |
| ----------------- | ------------------------------------------------------------ |
| `npm run dev`     | Dev server with HMR                                           |
| `npm run build`   | Production build to `dist/`                                   |
| `npm run preview` | Serve the built output locally                                |
| `npm run lint`    | Lint with oxlint                                              |
| `npm run resume`  | Regenerate `public/Madhav_Aggarwal_Resume.pdf` from site data  |
| `npm run og`      | Regenerate the social card and apple-touch icon               |
| `npm run assets`  | Both generators in one go                                     |

---

## Make it yours (start here)

Almost all content lives in **`src/data/portfolio.js`**. Change it there and every
section, the résumé PDF and the social card follow.

These values are the only guesses in the repo — **replace them before deploying**:

| Field                       | Where                          |
| --------------------------- | ------------------------------ |
| `profile.email`             | `src/data/portfolio.js`        |
| `profile.github` / `githubUser` | `src/data/portfolio.js`    |
| `profile.linkedin`          | `src/data/portfolio.js`        |
| `profile.leetcode` / `leetcodeUser` | `src/data/portfolio.js` |
| `profile.siteUrl`           | `src/data/portfolio.js`        |
| `projects[].live` / `.repo` | `src/data/portfolio.js`        |
| Canonical URL, OG URLs, JSON-LD | `index.html`               |
| Sitemap URL                 | `public/sitemap.xml`, `public/robots.txt` |

Then regenerate the derived assets:

```bash
npm run assets
```

### Résumé

`public/Madhav_Aggarwal_Resume.pdf` is generated from the same data by
`scripts/generate-resume.mjs` (a dependency-free PDF writer), so the download can
never drift from the site. Prefer your own designed résumé? Drop it at that exact
path and skip `npm run resume`.

### Contact form

Without configuration the form validates input and hands off to the visitor's mail
client, so no message is ever silently dropped. To collect submissions instead,
create a [Formspree](https://formspree.io) (or equivalent) endpoint and set:

```bash
# .env.local, and in Vercel → Project → Settings → Environment Variables
VITE_CONTACT_ENDPOINT=https://formspree.io/f/your-id
```

### LeetCode activity heatmap

`src/lib/leetcode.js` fetches a rolling year of submissions for
`profile.leetcodeUser`. LeetCode has no official public REST API and its GraphQL
endpoint blocks browser origins, so this goes through a key-less community proxy.
If that proxy is asleep, rate-limited, or the handle is not found, the section
falls back to a deterministic sample and labels the card as such.

---

## Deploying to Vercel

```bash
npm i -g vercel
vercel
```

Or import the repository at [vercel.com/new](https://vercel.com/new). Vercel detects
Vite automatically; `vercel.json` already pins the build command, SPA rewrites,
immutable caching for hashed assets, and security headers. No other configuration
is needed.

After the first deploy, update `profile.siteUrl`, the canonical/OG URLs in
`index.html`, and `public/sitemap.xml` to the real domain.

---

## Project structure

```
public/                     Static assets served as-is
  Madhav_Aggarwal_Resume.pdf
  og-image.png              Social share card (generated)
  favicon.svg  apple-touch-icon.png  site.webmanifest
  robots.txt  sitemap.xml
scripts/
  generate-resume.mjs       Data → one-page A4 PDF, no dependencies
  generate-og.mjs           SVG → og-image.png + apple-touch-icon.png (sharp)
src/
  components/
    icons/BrandIcons.jsx    GitHub / LinkedIn / LeetCode marks as inline SVG
    layout/                 Navbar, Footer, Preloader, ScrollProgress,
                            BackToTop, CursorGlow, AnimatedBackground
    sections/               Hero, About, Projects, Experience, Timeline,
                            Achievements, Skills, Activity, Contact
    ui/                     Section, SectionHeading, GlassCard, Button, Tag,
                            Reveal, Counter, SkillBar, SocialLinks
  data/portfolio.js         Single source of truth for all content
  data/socials.js           Social channel list
  hooks/                    useActiveSection, useMediaQuery
  lib/motion.js             Shared Framer Motion variants
  lib/leetcode.js           LeetCode activity fetch + deterministic fallback
  index.css                 Tailwind v4 theme tokens, keyframes, utilities
```

---

## Design and engineering notes

- **Design tokens** live in the `@theme` block of `src/index.css`. Colours,
  fonts, and animations are defined once and consumed as Tailwind utilities.
- **Motion is centralised** in `src/lib/motion.js` so every section enters with
  the same easing and rhythm. `prefers-reduced-motion` is honoured globally in CSS
  and individually by the counters, cursor glow and role rotator.
- **Performance:** Inter is self-hosted (no external font request); everything
  below the fold is code-split; React and Framer Motion are separate cache-stable
  chunks; the cursor glow, card spotlights and scroll indicators are driven by
  motion values and CSS transforms rather than React state, so scrolling and
  pointer movement cause no re-renders.
- **SEO:** descriptive title and meta description, canonical URL, Open Graph and
  Twitter cards, `Person` JSON-LD, sitemap, robots, and a `<noscript>` block
  carrying the core facts.
- **Accessibility:** skip link, visible focus rings, labelled icon buttons,
  `aria-current` on the active nav item, `role="progressbar"` on skill bars, and
  form fields wired to real `<label>` elements with inline validation messages.
