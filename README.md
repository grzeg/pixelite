# Pixelite

[![CI](https://github.com/grzeg/pixelite/actions/workflows/ci.yml/badge.svg)](https://github.com/grzeg/pixelite/actions/workflows/ci.yml)

Personal site of Grzegorz Martowski, published as Pixelite: a portfolio with a career timeline, a blog and a contact page, in Polish and English. Live at [pixelite.pl](https://pixelite.pl). Built with Next.js (App Router), strict TypeScript and a CI pipeline that checks formatting, lint, types, component tests, a production build, end-to-end tests and Lighthouse.

## Stack

- Next.js (App Router, React Server Components) + TypeScript (strict)
- Tailwind CSS + shadcn/ui
- Sanity: blog content (`/studio`, `src/sanity/`), rendered with Portable Text
- Storybook (Vitest + play functions + a11y addon), Vitest, Playwright, Lighthouse CI
- Sentry error tracking (enabled only when a DSN is set)
- Deploy: Vercel. CI: GitHub Actions

## Features

- Routing under `/pl` and `/en`; every UI string lives in one dictionary file.
- Canonical URLs, `hreflang` alternates (including `x-default`), Open Graph and Twitter metadata on every page.
- Homepage as a short router to three paths: portfolio, blog and contact.
- Career timeline and portfolio content kept as typed data per locale, not hardcoded in JSX.
- `Person` structured data (schema.org), sitemap and robots.
- Blog posts from Sanity, filtered by language. Without a configured Sanity project the blog shows its empty state instead of failing.
- Cookie consent: analytics storage is granted only after the visitor accepts.

## Decisions

**Accessible brand colour**

The brand orange (`#FF7600`) does not have enough contrast as text or a button background on a light surface. `--primary` therefore maps to a darker `--brand-orange-strong` (`#B85500`), and the plain orange is kept for large decorative areas.

**Accessibility as a gate, not a goal**

Three layers check accessibility: the `jsx-a11y` ESLint plugin, the Storybook a11y addon and Lighthouse CI. Lighthouse runs on `/pl`, `/pl/portfolio` and `/pl/kontakt`, three runs each, and an accessibility score below 0.95 fails the build. Performance (0.8), best practices (0.9) and SEO (0.9) are warnings.

**Content as data**

Career and portfolio entries live in `src/content/career.ts` as per-locale data, and pages only render them. Adding or correcting an entry never touches page components.

**Locale from `Accept-Language`**

The middleware picks `/pl` or `/en` from the browser's `Accept-Language` header and falls back to Polish. `/studio` and static assets are excluded from the redirect.

**Cheap observability**

Sentry runs with a 10% trace sample, without session replay or profiling, and is switched off entirely when no DSN is configured. That is enough for a low-traffic personal site.

**Built with an AI agent, under written rules**

The site was developed with an AI coding agent. Its rules (stack, i18n conventions, test requirements, content and tone guidelines, Conventional Commits) are in [AGENTS.md](AGENTS.md), and the CI gates decide what gets merged.

## Setup

```bash
pnpm install
cp .env.local.example .env.local
pnpm dev
```

Every variable in `.env.local` is optional: Sanity (`NEXT_PUBLIC_SANITY_*`), Google Analytics (`NEXT_PUBLIC_GA_ID`) and Sentry (`NEXT_PUBLIC_SENTRY_DSN`). On Vercel, set them per environment in the dashboard.

## Commands

```bash
pnpm dev              # dev server (localhost:3000)
pnpm build            # production build (gates lint + types)
pnpm start            # start production build

pnpm lint             # ESLint
pnpm format           # Prettier: fix
pnpm format:check     # Prettier: check (CI gate)

pnpm test             # Storybook (Vitest + play) + unit tests
pnpm test:e2e         # Playwright, on a real build + start
pnpm lhci             # Lighthouse CI (needs a production build)

pnpm storybook        # Storybook dev server (localhost:6006)
pnpm build-storybook  # Storybook static build
```

## Structure

- `src/app/[locale]/(home)` — homepage
- `src/app/[locale]/(site)` — portfolio, blog, contact
- `src/app/studio/` — Sanity Studio, outside `[locale]`
- `src/components/` — components (`ui/` = shadcn-based)
- `src/content/` — career and portfolio data
- `src/i18n/` — PL/EN dictionaries, locale config, metadata helpers
- `src/sanity/` — Sanity client, queries, schema
- `e2e/` — Playwright specs

## CI

`.github/workflows/ci.yml` runs `format:check`, `lint`, `tsc --noEmit`, `test`, `build`, `test:e2e` and `lhci`, on every PR to `main` and on every push to `main`.

## License

MIT
