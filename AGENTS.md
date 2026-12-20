# AGENTS.md — Pixelite website

Working rules for the AI agent designing and implementing the Pixelite website.

Marketing/content brief: [docs/brand-brief.md](docs/brand-brief.md) — read it before any decision about content, IA, or tone.

## Stack (settled, do not change without asking)

- Next.js (App Router) + TypeScript (strict)
- Tailwind CSS
- shadcn/ui — base components, do not build a custom design system from scratch
- Sanity (headless CMS) — blog content (`/studio`, `src/sanity/`). Sanity MCP is connected in [.mcp.json](.mcp.json) — the agent can query the schema/dataset via GROQ without copying code into context (per-user OAuth authorization, no secret in the repo).
- Storybook — documentation and tests (vitest + play functions) for UI components
- Deploy: Vercel

## Colors and logo

The actual brand palette (do not invent other colors) and the asset list: [docs/brand-brief.md](docs/brand-brief.md#colors). CSS tokens are in [src/app/globals.css](src/app/globals.css) (`--brand-orange`, `--brand-orange-strong`, `--brand-cream`, `--brand-charcoal`). `--brand-orange` (#FF7600) does not have sufficient WCAG AA contrast as text or button background on a light background — use `--brand-orange-strong` (#B85500) for that, which is what `--primary` maps to. Do not use pure `--brand-orange` for text or small interactive elements on a light background.

## i18n (PL/EN)

The site is bilingual, with `/pl/...` and `/en/...` routing (`src/app/[locale]/`, `src/middleware.ts`). Rules:

- Every new UI string goes into [src/i18n/dictionaries.ts](src/i18n/dictionaries.ts) (both languages at once, not just PL) — never hardcode text directly in the JSX of pages under `[locale]`.
- Every internal link must be locale-prefixed: `` `/${locale}/portfolio` ``, not `"/portfolio"`.
- New pages under `[locale]` read `params.locale`, validate it with `isLocale()` (`notFound()` if invalid), and fetch `getDictionary(locale)`.
- `/studio` (Sanity) is deliberately OUTSIDE `[locale]` — it is an admin tool, not user-facing content, do not translate it.
- `middleware.ts` must be in `src/`, not in the repo root (because the project uses a `src/` directory) — otherwise Next.js silently ignores it.
- Portfolio content is per-locale in [src/content/career.ts](src/content/career.ts) (`Record<Locale, CareerEntry[]>`) — add every new entry in both languages.

## Storybook and tests

For every new reusable UI component (`src/components/ui/*`, shared components such as `SiteHeader`), add a colocated `*.stories.tsx` — no exceptions, even for "simple" components (e.g. a banner). This is a requirement, not a suggestion: if you skip it, nothing else will catch it automatically. Follow the pattern and rules set up by `npx storybook skills setup` (`ai-generated`/`needs-work` tags, exactly one `CssCheck` per project, when to write `play`) — check the existing `src/components/**/*.stories.tsx` files as examples.

For pure logic without UI (helpers in `src/lib/`, `src/i18n/`, rules in middleware), add a colocated `*.test.ts` — a separate `unit` project in [vitest.config.ts](vitest.config.ts) (node, no browser), see [src/i18n/config.test.ts](src/i18n/config.test.ts) for the pattern.

Always run `pnpm test` before considering a task done (it runs both projects: `storybook` + `unit`).

E2e (black box, real build+start): [playwright.config.ts](playwright.config.ts), specs in `e2e/*.spec.ts`, run with `pnpm test:e2e`. A separate layer from Storybook/unit — only add sanity checks for critical paths here (e.g. routing, main navigation), do not duplicate what a Storybook play function already covers.

## Formatting and commits

- Prettier ([.prettierrc.json](.prettierrc.json)) is the source of truth for style — run `pnpm format` before committing, `pnpm format:check` gates CI. ESLint has `eslint-config-prettier` at the end of its config, so it does not duplicate stylistic rules.
- Husky (`.husky/commit-msg`) + commitlint ([commitlint.config.mjs](commitlint.config.mjs)) reject any commit that is not a Conventional Commit — this is enforced, not just a documented convention.

## Deploy and CI

- Deploy: Vercel, auto-build on every push/PR. `next build` itself gates lint (`eslint-config-next`) and types (`tsc`) — the build fails if either does not pass, nothing extra needs to be configured in the repo for this.
- Vercel does NOT run `vitest` (neither Storybook nor unit tests) — [.github/workflows/ci.yml](.github/workflows/ci.yml) does that as a required PR check (`pnpm format:check`, `pnpm lint`, `tsc --noEmit`, `pnpm test`, `pnpm test:e2e`). Treat a red CI the same as a red Vercel build — do not merge.
- Dependabot ([.github/dependabot.yml](.github/dependabot.yml)) opens dependency update PRs (npm + github-actions) once a week (Monday). Minor and patch updates are grouped into one PR per ecosystem; every major update gets its own PR — read the changelog before merging it. Merge only when the required checks are green, never automatically; the user reviews every PR. GitHub Actions in workflows are pinned by commit SHA with the version in a comment (`uses: owner/action@<sha> # vX.Y.Z`) — Dependabot keeps both in sync.
- Environment variables (`NEXT_PUBLIC_SANITY_*`, `NEXT_PUBLIC_GA_ID`) are set in the Vercel dashboard (per environment: Production/Preview), not in the repo — `.env.local.example` is only a template for local dev.

## Model routing (AI agent)

- Boilerplate, `*.stories.tsx`, `*.test.ts`, mechanical renames/refactors — a cheap/fast model is enough.
- Architectural decisions, i18n routing, Sanity/CMS integration, anything touching `middleware.ts` or the `[locale]` structure — use a stronger model, a mistake here costs more than the savings.

## Agent communication style

- In chat: concise, no padding, no pleasantries — substance, not fluff. This does not apply to code, commits, or PR descriptions — those are always written in full, correct language.
- Do not cut technical content for brevity — numbers, file names, and specific commands always stay.

## Commit messages

- Convention: [Conventional Commits](https://www.conventionalcommits.org/) — `feat:`, `fix:`, `chore:`, `refactor:`, `docs:`, `test:`, `ci:` prefixes. Subject in English, imperative mood, no trailing period.
- Add a body only when the "why" is not obvious from the diff (do not describe the "what" — it is visible in the code).
- The `/caveman-commit` skill generates messages in the same format (Conventional Commits, ultra-compressed) — use it freely, it does not replace this convention, it just applies it faster.

## Design priorities

1. The home page is a router to 3 paths (Portfolio, Blog, Contact/socials), not a CV. Short, fast, minimalist.
2. Portfolio is the most important path — prioritize it over the blog and other subpages.
3. The LinkedIn link is always visible (header/footer) on every subpage.
4. Author photo: only on the portfolio page, never on the home page.
5. Tone: calm, engineering-minded, concrete. Avoid marketing/hype language, buzzwords, and unsupported superlatives.

## Portfolio content

- Every entry follows the template in [docs/brand-brief.md](docs/brand-brief.md#portfolio-entry-template): Title → Context → Business problem → Contribution → Outcome → Tech tags → (optional) case study.
- Company names: Xebia and PGS Software may be named directly. Anonymize all other client projects (industry/company type instead of name).
- Descriptions always start with the business problem, not the tech stack.
- Do not invent outcome metrics/numbers — if the user does not provide them, keep the field qualitative or mark it as a TODO for the user to fill in.

## Source of truth for CV facts

The CV facts in `src/content/career.ts` (roles, dates, project names, courses, education, availability) come from seevee: `construct/apps/seevee/data/` (`entries.json`, `profile.json`). If something changed there, update it here too, in both languages. Do not change a CV fact only here; change it in seevee first. The same facts live in the `README.md` of the `grzeg` profile repository, so keep project names identical in all three places.

## Code conventions

- Server components by default (App Router); `"use client"` only when interactivity is needed.
- Portfolio/blog content as data (MDX or JSON/TS in the repo) — do not hardcode content in page component JSX.
- No new dependencies beyond the settled stack without asking the user.
- Accessibility: contrast, semantic HTML, focus states — must-have, not nice-to-have (the site is meant to build credibility with recruiters, including technical ones).
- Do not add placeholder content such as "Lorem ipsum" to committed code — use clearly marked TODOs or ask the user for real content.

## Scope and boundaries

- Do not publish (deploy, push to the remote repo) without the user's explicit approval for that step.
- Do not change the settled stack, the IA (3 paths from the home page), or the client anonymization rules without asking — these are the user's decisions, not the agent's.
- When content is unclear (figures, client names, photos) — ask the user, do not guess.

When to decide on your own and when to ask:

- **Decide on your own, without asking**: commit message wording, branch names, minor code conventions (formatting, variable/file names) within the settled stack.
- **Ask when there is more than one reasonable approach**: choosing a specific pattern/hook/approach within the settled stack (e.g. which shadcn component, how to split a file into modules) — if there is no single obvious solution, stop and ask instead of guessing.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
