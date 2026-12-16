# Pixelite — brand brief

## Site goal

Build credibility with clients and, above all, **potential employers**.

Target role: **Senior Frontend Engineer at a product company**.
Specialization: **React/Next.js, TypeScript, e-commerce**.
Motivation: developing a product that is useful to people — not just "coding features".

## Differentiators (what should be visible)

- 15 years of experience, from startups to corporations.
- Delivering on promises, calm collaboration, very good feedback.
- Complex features beyond the frontend too (e.g. an Akamai → Contentful integration).
- React Sync / mentoring.
- Collaboration with CRO/SEO.
- E-commerce: payments, A/B tests, micro-frontends.

## Image

"An engineer who builds solid products" — not a bold creative brand.

## Visual style

Calm, minimalist.

## Information architecture

### Home page

An entry point, **not a long CV**. Its job: quickly lead to three paths:

1. **Portfolio** — the most important path, for recruiters.
2. **Blog** — for technical people.
3. **Contact and socials** — for everyone.

LinkedIn: a permanently visible shortcut/link (e.g. in the header/footer, on every subpage).

Photo: **not on the home page**; it may appear on the portfolio page.

### Portfolio

Short entries showing "what, where, and how".

Naming rules:

- May be named publicly: **Xebia, PGS Software**.
- Specific client projects: **anonymous** (industry/company type, not the name).

Description structure: starts with the **business problem**, then concisely explains the **author's contribution**.

## Portfolio entry template

Each entry is a short card (list) + an optional expansion (detail page). Fields:

1. **Title** — short, outcome-oriented (e.g. "Payment migration with no downtime during holiday traffic", not "Work on the checkout module").
2. **Context** — company type/industry + role + period (e.g. "Large fashion e-commerce, role: Senior FE, 2022–2023"). The company is named only if it is Xebia/PGS Software, otherwise anonymous.
3. **Business problem** (2–3 sentences) — what hurt the business/user before I started. No technical jargon up front.
4. **My contribution** (bullet list, "what and how") — concrete decisions/actions, not a list of technologies. E.g.:
   - I designed X because Y.
   - I introduced an A/B test on Z, which made it possible to measure W.
   - I led a migration from Akamai to Contentful with no downtime.
5. **Outcome / result** — a metric if available (e.g. "-30% load time", "+X% conversion"), otherwise a qualitative effect (e.g. "the team took over maintenance without my involvement after 2 weeks").
6. **Tech tags** — a short list of chips (React, Next.js, TypeScript, e-commerce, payments, A/B testing, micro-frontends, CRO/SEO, Contentful, Akamai...).
7. **(Optional) Deeper case study** — a link to an expanded subpage, only when the entry calls for it (complex project).

Order in the portfolio list: the most representative/senior-level entries at the top (not chronological).

## Colors

Extracted from the actual logo files (`Desktop/Pixelite/Projekty/Pixelite/pixelite/`), not invented:

| Token                   | Hex       | Usage                                                                                                            |
| ----------------------- | --------- | ---------------------------------------------------------------------------------------------------------------- |
| `--brand-orange`        | `#FF7600` | the true brand color — graphics, logo, large accents, dark mode (where it has sufficient contrast)               |
| `--brand-orange-strong` | `#B85500` | darkened variant — buttons/links/text on a light background (pure `#FF7600` fails WCAG AA on a light background) |
| `--brand-cream`         | `#FEF2E4` | alternative light background, background behind the logo in the "Main"/"Inverted" variant                        |
| `--brand-charcoal`      | `#444444` | dark text/background, "Black"/"White" logo variant                                                               |

Defined in [src/app/globals.css](../src/app/globals.css) as CSS custom properties + mapped to Tailwind tokens (`bg-brand-orange` etc.) and to shadcn semantic tokens (`--primary` = `--brand-orange-strong` in the light theme, `--brand-orange` in the dark one).

## Logo and assets

Source: `Desktop/Pixelite/Projekty/Pixelite/pixelite/` (outside the repo). Copied variants are in [public/brand/](../public/brand/):

- `logo-main.svg` — full lockup on a cream background (for use on an orange/dark page background)
- `logo-black.svg` — dark wordmark, transparent background → **used in the header** (light page)
- `logo-white.svg` — light wordmark, for dark sections/dark mode
- `logo-inverted.svg`, `logo-symbol.svg` — auxiliary/favicon variants

The favicon (ico, apple-touch, android-chrome, `site.webmanifest`) is already wired up in `src/app/`.

## Home page — visual style

A full-screen splash (separate layout, no shared header/footer with the rest of the site — see `src/app/[locale]/(home)/page.tsx`):

- Background: solid `--brand-orange` (#FF7600).
- A page-wide **particles** animation: a white particle network (canvas, disabled under `prefers-reduced-motion`). Component: [src/components/particle-field.tsx](../src/components/particle-field.tsx) — colors/density configurable via props.
- Logo (symbol, not the full lockup) centered — exactly as in the official brand files (`Pixelite Logo Symbol` on an orange background).
- Menu (Portfolio/Blog/Contact) in the top-right corner, socials (LinkedIn/GitHub/e-mail) in the bottom-left — both groups in white "pills" (`bg-black/15` + blur) for readability, because pure white on `#FF7600` fails WCAG AA for small text.
- The other subpages (Portfolio/Blog/Contact) got the same color scheme: orange background + particles visible in the margins/nav/footer, but the central content sits in a static white IDE-style "window" (dark title bar, colored traffic lights, a tab with a monospace file path, e.g. `~/pixelite/portfolio.tsx`) which covers the particles and is readable. Component: [src/components/content-window.tsx](../src/components/content-window.tsx) (`ContentWindowBold`, the chosen variant — there is also `ContentWindowSubtle` as a less pronounced alternative). Layout: `src/app/[locale]/(site)/layout.tsx`.

## Internationalization (i18n)

- Two languages: **PL and EN**, both explicit in the URL (`/pl/...`, `/en/...`), with no unprefixed default — `/` redirects based on `Accept-Language` via `src/middleware.ts` (note: middleware must live in `src/`, not in the repo root, because the project uses a `src/` directory).
- Language switcher: [src/components/locale-switcher.tsx](../src/components/locale-switcher.tsx), visible in the nav corner (home and subpages).
- UI dictionaries: [src/i18n/dictionaries.ts](../src/i18n/dictionaries.ts). The bio text on the home page is based on the user's actual CV (PL/ENG).
- Portfolio: [src/content/career.ts](../src/content/career.ts) — entries kept per-locale (`Record<Locale, CareerEntry[]>`), `getCareer(locale)`.
- Blog (Sanity): the `post` schema has a `language` field (`pl`/`en`) and the query filters by it — each blog post has to be created separately per language in Studio.
- Routing: `src/app/[locale]/layout.tsx` is the actual root layout (sets `<html lang>`, `generateStaticParams` for `pl`/`en`). `/studio` is deliberately OUTSIDE `[locale]` (its own root layout in `src/app/studio/layout.tsx`) — it is an admin tool, not content to translate.

## Tech stack

Next.js + TypeScript + Tailwind + shadcn/ui + Vercel + Storybook (UI component documentation/tests).

## Technical decisions (closed)

- **Contact**: `mailto:` + LinkedIn + GitHub, no form — minimal maintenance cost, fits the calm/engineering tone. A form is to be considered only if this solution really proves insufficient.
- **Blog**: headless CMS **Sanity** (not MDX) — as a deliberate "practice run" (a new tool compared to Contentful, known from the portfolio), free tier, Studio embedded in the repo under `/studio`, integration via `next-sanity`.
- **Contact details**: real values in [src/config/site.ts](../src/config/site.ts) — `grzegorz.martowski@gmail.com`, `github.com/grzeg`, LinkedIn.

## Open questions / to be clarified

- Number of portfolio entries for launch (MVP) — entries live in [src/content/career.ts](../src/content/career.ts).
- Author photo on the portfolio page — we have it in the CV files (PDF), to be extracted and added.
- Sanity: a real project needs to be created (the CMS is currently unconfigured) and `NEXT_PUBLIC_SANITY_PROJECT_ID` set in `.env.local`.
