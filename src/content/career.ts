import type { Locale } from "@/i18n/config";

/** A bullet point, optionally with a nested list under it. */
export type Bullet = string | { text: string; items: string[] };

export type CareerProject = {
  role: string;
  /** Project the role belonged to; absent when the company has a single role. */
  name?: string;
  period: string;
  bullets: Bullet[];
  tags: string[];
};

export type Initiative = {
  title: string;
  period: string;
  bullets: string[];
  tags: string[];
};

export type CareerEntry = {
  company: string;
  period: string;
  projects: CareerProject[];
  initiatives?: Initiative[];
};

export type PersonalProject = {
  title: string;
  period: string;
  bullets: string[];
  tags: string[];
  /** Source repository, rendered as a link next to the title. */
  repoUrl?: string;
};

export type Education = {
  school: string;
  degrees: { degree: string; years: string; note?: string }[];
};

export type Language = {
  name: string;
  level: string;
};

export type Certification = {
  name: string;
  date: string;
};

export type EcosystemItem = {
  label: string;
  icon: "apple" | "webstorm" | "claude";
};

const ecosystem: EcosystemItem[] = [
  { label: "MacBook / macOS", icon: "apple" },
  { label: "JetBrains WebStorm", icon: "webstorm" },
  { label: "Claude Code", icon: "claude" },
];

// Source of truth: seevee (construct/apps/seevee/data/entries.json + profile.json).
// Every change there = a change here, in both languages. Newest first.
const career: Record<Locale, CareerEntry[]> = {
  pl: [
    {
      company: "Xebia (dawniej PGS Software)",
      period: "01.2019 – 12.2026",
      projects: [
        {
          role: "Senior Frontend Developer",
          name: "e-commerce (branża nikotynowa), Next.js",
          period: "03.2026 – 12.2026",
          bullets: [
            "Odpowiadałem za kod oraz decyzje techniczne w obszarze funkcjonalności SEO i CRO. Współpracowałem z klientem i specjalistami SEO/CRO.",
            "Przeprowadziłem migrację ponad 4000 przekierowań z Akamai do Contentful, rynek po rynku (od najmniejszego do największego): ruch z wyszukiwarki utrzymany, bez błędów 404. Napisałem skrypty w Node.js (migracja, raport dla PM-a, weryfikacja wyniku); skrypt migracji usuwał też nieużywane i zduplikowane wpisy. Claude Code pomógł mi go przygotować oraz zrozumieć komponent Redirect i architekturę przekierowań w systemie.",
            "Wdrażałem monitoring (Datadog), testy A/B i feature flags (Optimizely) oraz śledzenie zachowań użytkowników (Hotjar); przeprowadzałem audyty Core Web Vitals i dostępności w Lighthouse.",
            "Diagnozowałem i naprawiałem błędy z produkcji, korzystając z Datadog.",
            "Prowadziłem code review, także dla osób spoza zespołu; przy bardzo dużych lub generowanych przez AI pull requestach wspierałem się Claude Code.",
            "Pracowałem z Claude Code i GitHub Copilot w pełnym wymiarze godzin: nie tylko przy kodzie, ale też przy dokumentacji, code review, planowaniu funkcjonalności i rekonesansie technologii i architektury (np. przy migracji z Akamai). Dawałem agentom kontekst (AGENTS.md i CLAUDE.md z zasadami projektu, ograniczenia, granice komponentów). Nie zlecałem AI mergowania: zmiany przeglądałem sam, przed mergem delegowałem przegląd agentowi-reviewerowi i akceptowałem je krok po kroku, sprawdzając testami i code review.",
            "Planowałem sprinty wspólnie z Product Ownerem po stronie klienta; wprowadzałem standardy kodowania w zespole i dokumentowałem je w Confluence.",
            "Wspierałem nowych członków zespołu w onboardingu (ostatnio wdrażałem do zespołu nowego programistę).",
            "Wdrażałem UI na podstawie projektów w Figmie (Developer Mode) i uzgadniałem je z grafikiem.",
          ],
          tags: [
            "Next.js",
            "SSR",
            "SSG",
            "ISR",
            "CSR",
            "React Server Components",
            "React",
            "TypeScript",
            "Node.js",
            "Contentful",
            "Akamai",
            "Optimizely",
            "Hotjar",
            "Datadog",
            "Lighthouse",
            "Confluence",
            "Claude Code",
            "Context API",
            "REST API",
            "Jest",
            "Testing Library",
            "Cypress",
            "GitHub Copilot",
            "Azure DevOps",
            "Figma",
          ],
        },
        {
          role: "Senior Frontend Developer",
          name: "e-commerce (turystyka), Next.js",
          period: "08.2025 – 03.2026",
          bullets: [
            "Utrzymywałem i rozbudowywałem frontend platformy rezerwacji wyjazdów wakacyjnych (współpraca z zewnętrznym silnikiem wyszukiwania): dynamiczne filtry (m.in. data, cena, miejsce wyjazdu) i integracja bezpiecznych płatności.",
            "Wdrażałem w zespole warianty testów A/B w Optimizely, definiowane przez Product Ownera; optymalizowałem wydajność frontendu.",
            "Pair programming w pełnym wymiarze z drugim Senior Frontend Developerem przy budowie systemu dla dużego europejskiego operatora turystycznego: każdą funkcjonalność znały dwie osoby.",
            "Interfejs budowaliśmy na komponentach shadcn/ui (Radix UI), które zapewniają część wsparcia dla dostępności (obsługa klawiatury, ARIA).",
            "W pełnym wymiarze godzin pracowałem z Claude Code i GitHub Copilot: nie tylko przy kodzie, ale też przy dokumentacji, code review i planowaniu nowych funkcjonalności.",
            "Wdrażałem UI na podstawie projektów w Figmie (Developer Mode) i uzgadniałem je z grafikiem.",
          ],
          tags: [
            "Next.js",
            "SSR",
            "SSG",
            "ISR",
            "CSR",
            "React",
            "TypeScript",
            "Optimizely",
            "Core Web Vitals",
            "Redux Toolkit",
            "React Query",
            "Context API",
            "REST API",
            "Jest",
            "Testing Library",
            "Cypress",
            "shadcn/ui",
            "GitHub Copilot",
            "Claude Code",
            "Azure DevOps",
            "Figma",
          ],
        },
        {
          role: "Senior Frontend Developer",
          name: "aplikacja healthcare (odchudzanie), Next.js",
          period: "04.2024 – 08.2025",
          bullets: [
            "Tworzyłem nowe funkcjonalności oraz rozbudowywałem i utrzymywałem aplikację w Next.js na rynek brytyjski, m.in. formularz zakupowy (checkout) do kroku płatności.",
            "Zamknąłem wszystkie alerty bezpieczeństwa GitHub Dependabot o poziomie critical i high oraz większość pozostałych w ok. 50 repozytoriach klienta, także we wspólnych bibliotekach frontendowych (aktualizacje zależności, overrides, npm audit).",
            "Wdrażałem UI na podstawie projektów w Figmie (Developer Mode) i uzgadniałem je z grafikiem.",
          ],
          tags: [
            "Next.js",
            "SSR",
            "SSG",
            "ISR",
            "CSR",
            "React",
            "TypeScript",
            "Redux Toolkit",
            "React Query",
            "Context API",
            "REST API",
            "Jest",
            "Testing Library",
            "Cypress",
            "Azure DevOps",
            "Figma",
          ],
        },
        {
          role: "Senior Frontend Developer",
          name: "platforma compliance, mikrofrontendy",
          period: "10.2022 – 04.2024",
          bullets: [
            "Tworzyłem funkcjonalności w architekturze mikrofrontendów (Webpack Module Federation) i migrowałem funkcjonalności ze starego monolitu do niezależnie wdrażanych mikrofrontendów.",
            "Rozbudowywałem wspólną bibliotekę komponentów (design system) w Storybooku i uczestniczyłem w sesjach planowania architektury.",
            "Wdrażałem UI na podstawie projektów w Figmie (Developer Mode) i uzgadniałem je z grafikiem.",
          ],
          tags: [
            "React",
            "TypeScript",
            "Webpack Module Federation",
            "Storybook",
            "REST API",
            "Jest",
            "Testing Library",
            "Cypress",
            "React Router",
            "Azure DevOps",
            "Figma",
          ],
        },
        {
          role: "Frontend Developer",
          name: "back office kart podarunkowych",
          period: "01.2022 – 10.2022",
          bullets: [
            "Zbudowałem aplikację w React.js dla zespołów operacyjnych i finansowych: filtrowanie, sortowanie i raporty finansowe.",
          ],
          tags: [
            "React",
            "TypeScript",
            "Ant Design",
            "Jest",
            "Webpack",
            "i18next",
            "JWT",
            "REST API",
            "Testing Library",
            "Cypress",
            "React Router",
          ],
        },
        {
          role: "Frontend Developer",
          name: "biblioteka płatności (PCI)",
          period: "01.2019 – 01.2022",
          bullets: [
            "W dwuosobowym zespole współtworzyłem bibliotekę JS do obsługi płatności kartą (pod PCI DSS 3.2.1), niezależną od frameworka: pola płatnicze wstrzykiwane w iframe z serwera spełniającego PCI, 3D Secure (w związku z nadchodzącym PSD2/SCA), Apple Pay i Visa Checkout, z bezpiecznym przekazywaniem danych między domenami (Publish-Subscribe, postMessage). Odpowiadałem za Apple Pay, Visa Checkout, montowanie pól płatności na stronie i dokumentację. Po roku wdrożyliśmy TypeScript. Biblioteka była używana przez kilka lat (co najmniej 3 poprawione wersje) i przeszła audyt zewnętrznej firmy zatrudnionej przez klienta.",
          ],
          tags: ["TypeScript", "3D Secure", "Apple Pay", "postMessage", "iframe"],
        },
      ],
      initiatives: [
        {
          title: "Gildia React.js (opiekun i moderator)",
          period: "09.2025 – 12.2026",
          bullets: [
            "Opiekun i moderator wewnętrznej gildii React.js (15–30+ uczestników z różnych projektów).",
            "Wystąpienia: „React Compiler – koniec useMemo, useCallback i memo?”, „PostHog – narzędzie do wszystkiego, ale czy na pewno?”, „shadcn/ui – useCopyAndPaste()”.",
          ],
          tags: ["React"],
        },
      ],
    },
    {
      company: "Avra sp. z o.o.",
      period: "10.2014 – 12.2018",
      projects: [
        {
          role: "Frontend Developer",
          name: "platformy webowe",
          period: "10.2014 – 12.2018",
          bullets: [
            {
              text: "Rozwijałem i utrzymywałem:",
              items: [
                "platformę jednego z największych dostawców benefitów pracowniczych w Polsce,",
                "forum klientów jednej z dwóch największych sieci marketów budowlanych w Polsce,",
                "serwis łączący klientów ze specjalistami: klient opisuje zlecenie, a wykonawcy odpowiadają wycenami.",
              ],
            },
            "Pracowałem nad migracją frontendu platformy benefitowej z jQuery do React.js oraz wdrażaniem nowych projektów graficznych w nowej architekturze mikroserwisowej (migracja z monolitu).",
          ],
          tags: [
            "React",
            "JavaScript",
            "AngularJS",
            "jQuery",
            "HTML5",
            "CSS3",
            "PHP/Symfony",
            "Git",
            "Jest",
          ],
        },
      ],
    },
    {
      company: "Pixelite",
      period: "06.2014 – 12.2018",
      projects: [
        {
          role: "Freelance Web Developer",
          name: "freelance obok etatu, strony dla mikrofirm, współpraca z grafikiem",
          period: "06.2014 – 12.2018",
          bullets: [],
          tags: [
            "PHP",
            "JavaScript",
            "jQuery",
            "Bootstrap",
            "Foundation",
            "WordPress",
            "CSS3",
            "HTML5",
          ],
        },
      ],
    },
    {
      company: "The Green Line",
      period: "05.2014 – 10.2014",
      projects: [
        {
          role: "Junior Web Developer",
          name: "platforma rozliczeniowa dla firmy MLM",
          period: "05.2014 – 10.2014",
          bullets: [],
          tags: [
            "PHP",
            "Zend",
            "Laravel",
            "JavaScript",
            "jQuery",
            "MySQL",
            "CSS3",
            "HTML",
            "Bootstrap",
          ],
        },
      ],
    },
    {
      company: "Funmedia",
      period: "10.2013 – 04.2014",
      projects: [
        {
          role: "Junior Web Developer",
          name: "platforma kursów e-learningowych",
          period: "10.2013 – 04.2014",
          bullets: [],
          tags: ["PHP", "Zend", "JavaScript", "jQuery", "CSS3", "HTML"],
        },
      ],
    },
    {
      company: "Credit Suisse CoE Wrocław",
      period: "07.2012 – 04.2013",
      projects: [
        {
          role: "Junior Web Developer / Publisher",
          name: "utrzymanie stron korporacyjnych i formularzy",
          period: "07.2012 – 04.2013",
          bullets: [],
          tags: ["HTML", "CSS3", "JavaScript", "jQuery"],
        },
      ],
    },
  ],
  en: [
    {
      company: "Xebia (formerly PGS Software)",
      period: "01.2019 – 12.2026",
      projects: [
        {
          role: "Senior Frontend Developer",
          name: "e-commerce (nicotine industry), Next.js",
          period: "03.2026 – 12.2026",
          bullets: [
            "Owned the codebase and technical decisions for SEO and CRO features; collaborated with the client and SEO/CRO specialists.",
            "Migrated over 4,000 redirects from Akamai to Contentful, market by market (smallest to largest): search traffic held, no 404s. Wrote Node.js scripts (migration, report for the PM, result verification); the migration script also removed unused and duplicate entries. Claude Code helped me prepare it and understand the Redirect component and the redirect architecture of the system.",
            "Implemented monitoring (Datadog), A/B tests and feature flags (Optimizely) and user behavior tracking (Hotjar); ran Core Web Vitals and accessibility audits in Lighthouse.",
            "Diagnosed and fixed production issues using Datadog.",
            "Conducted code reviews, including for people outside the team; for very large or AI-generated pull requests used Claude Code for support.",
            "Worked with Claude Code and GitHub Copilot full time: not only on code but also on documentation, code review, feature planning and technology and architecture reconnaissance (e.g. for the Akamai migration). Gave agents context (AGENTS.md and CLAUDE.md with project rules, constraints, component boundaries). I didn't let AI merge: I reviewed changes myself, delegated a review to a reviewer agent before merging and accepted changes step by step, checking with tests and code review.",
            "Planned sprints together with the client's Product Owner; introduced coding standards in the team and documented them in Confluence.",
            "Supported new team members in onboarding (most recently onboarded a new developer).",
            "Implemented UI from Figma designs (Developer Mode) and agreed the designs with the graphic designer.",
          ],
          tags: [
            "Next.js",
            "SSR",
            "SSG",
            "ISR",
            "CSR",
            "React Server Components",
            "React",
            "TypeScript",
            "Node.js",
            "Contentful",
            "Akamai",
            "Optimizely",
            "Hotjar",
            "Datadog",
            "Lighthouse",
            "Confluence",
            "Claude Code",
            "Context API",
            "REST API",
            "Jest",
            "Testing Library",
            "Cypress",
            "GitHub Copilot",
            "Azure DevOps",
            "Figma",
          ],
        },
        {
          role: "Senior Frontend Developer",
          name: "e-commerce (travel), Next.js",
          period: "08.2025 – 03.2026",
          bullets: [
            "Maintained and extended the frontend of a holiday booking platform (integrated with an external search engine): dynamic filters (e.g. date, price, departure point) and secure payment integration.",
            "Implemented A/B test variants in Optimizely, defined by the Product Owner; optimized frontend performance.",
            "Pair-programmed full time with another Senior Frontend Developer on a system for a large European travel operator: every feature was known to two people.",
            "Built the UI on shadcn/ui components (Radix UI), which provide part of the accessibility support (keyboard support, ARIA).",
            "Worked full time with Claude Code and GitHub Copilot: not only on code but also on documentation, code review and planning new features.",
            "Implemented UI from Figma designs (Developer Mode) and agreed the designs with the graphic designer.",
          ],
          tags: [
            "Next.js",
            "SSR",
            "SSG",
            "ISR",
            "CSR",
            "React",
            "TypeScript",
            "Optimizely",
            "Core Web Vitals",
            "Redux Toolkit",
            "React Query",
            "Context API",
            "REST API",
            "Jest",
            "Testing Library",
            "Cypress",
            "shadcn/ui",
            "GitHub Copilot",
            "Claude Code",
            "Azure DevOps",
            "Figma",
          ],
        },
        {
          role: "Senior Frontend Developer",
          name: "healthcare app (weight loss), Next.js",
          period: "04.2024 – 08.2025",
          bullets: [
            "Built new features and extended and maintained a Next.js application for the UK market, including checkout up to the payment step.",
            "Closed all critical and high GitHub Dependabot alerts and most of the lower-severity ones across ~50 client repositories, including shared frontend libraries, through dependency upgrades, overrides and npm audit.",
            "Implemented UI from Figma designs (Developer Mode) and agreed the designs with the graphic designer.",
          ],
          tags: [
            "Next.js",
            "SSR",
            "SSG",
            "ISR",
            "CSR",
            "React",
            "TypeScript",
            "Redux Toolkit",
            "React Query",
            "Context API",
            "REST API",
            "Jest",
            "Testing Library",
            "Cypress",
            "Azure DevOps",
            "Figma",
          ],
        },
        {
          role: "Senior Frontend Developer",
          name: "compliance platform, microfrontends",
          period: "10.2022 – 04.2024",
          bullets: [
            "Built features in a microfrontend architecture (Webpack Module Federation) and migrated features from a legacy monolith to independently deployed microfrontends.",
            "Extended the shared component library (design system) in Storybook and took part in architecture planning sessions.",
            "Implemented UI from Figma designs (Developer Mode) and agreed the designs with the graphic designer.",
          ],
          tags: [
            "React",
            "TypeScript",
            "Webpack Module Federation",
            "Storybook",
            "REST API",
            "Jest",
            "Testing Library",
            "Cypress",
            "React Router",
            "Azure DevOps",
            "Figma",
          ],
        },
        {
          role: "Frontend Developer",
          name: "gift card back office",
          period: "01.2022 – 10.2022",
          bullets: [
            "Built a React application for operations and finance teams: filtering, sorting and financial reports.",
          ],
          tags: [
            "React",
            "TypeScript",
            "Ant Design",
            "Jest",
            "Webpack",
            "i18next",
            "JWT",
            "REST API",
            "Testing Library",
            "Cypress",
            "React Router",
          ],
        },
        {
          role: "Frontend Developer",
          name: "payments library (PCI)",
          period: "01.2019 – 01.2022",
          bullets: [
            "In a two-person team, co-built a framework-agnostic JS library for card payments (under PCI DSS 3.2.1): payment fields injected in an iframe served from a PCI-compliant server, 3D Secure (ahead of PSD2/SCA), Apple Pay and Visa Checkout, with secure cross-domain data passing (Publish-Subscribe, postMessage). Responsible for Apple Pay, Visa Checkout, mounting the payment fields on the page and documentation. We introduced TypeScript after a year. The library was used for several years (at least 3 revised versions) and passed an audit by an external firm hired by the client.",
          ],
          tags: ["TypeScript", "3D Secure", "Apple Pay", "postMessage", "iframe"],
        },
      ],
      initiatives: [
        {
          title: "React.js guild (lead and moderator)",
          period: "09.2025 – 12.2026",
          bullets: [
            "Lead and moderator of the internal React.js guild (15–30+ attendees from various projects).",
            "Talks: “React Compiler – the end of useMemo, useCallback and memo?”, “PostHog – a tool for everything, but is it really?”, “shadcn/ui – useCopyAndPaste()”.",
          ],
          tags: ["React"],
        },
      ],
    },
    {
      company: "Avra sp. z o.o.",
      period: "10.2014 – 12.2018",
      projects: [
        {
          role: "Frontend Developer",
          name: "web platforms",
          period: "10.2014 – 12.2018",
          bullets: [
            {
              text: "Developed and maintained:",
              items: [
                "the platform of one of the largest employee benefits providers in Poland,",
                "a customer forum for one of the two largest DIY retail chains in Poland,",
                "a marketplace connecting customers with local specialists: a customer describes a job and contractors reply with quotes.",
              ],
            },
            "Worked on migrating the frontend of the benefits platform from jQuery to React.js and implementing new designs within a new microservice architecture (migration from a monolith).",
          ],
          tags: [
            "React",
            "JavaScript",
            "AngularJS",
            "jQuery",
            "HTML5",
            "CSS3",
            "PHP/Symfony",
            "Git",
            "Jest",
          ],
        },
      ],
    },
    {
      company: "Pixelite",
      period: "06.2014 – 12.2018",
      projects: [
        {
          role: "Freelance Web Developer",
          name: "freelance alongside a full-time job, websites for micro-businesses, working with a designer",
          period: "06.2014 – 12.2018",
          bullets: [],
          tags: [
            "PHP",
            "JavaScript",
            "jQuery",
            "Bootstrap",
            "Foundation",
            "WordPress",
            "CSS3",
            "HTML5",
          ],
        },
      ],
    },
    {
      company: "The Green Line",
      period: "05.2014 – 10.2014",
      projects: [
        {
          role: "Junior Web Developer",
          name: "billing platform for an MLM company",
          period: "05.2014 – 10.2014",
          bullets: [],
          tags: [
            "PHP",
            "Zend",
            "Laravel",
            "JavaScript",
            "jQuery",
            "MySQL",
            "CSS3",
            "HTML",
            "Bootstrap",
          ],
        },
      ],
    },
    {
      company: "Funmedia",
      period: "10.2013 – 04.2014",
      projects: [
        {
          role: "Junior Web Developer",
          name: "e-learning course platform",
          period: "10.2013 – 04.2014",
          bullets: [],
          tags: ["PHP", "Zend", "JavaScript", "jQuery", "CSS3", "HTML"],
        },
      ],
    },
    {
      company: "Credit Suisse CoE Wrocław",
      period: "07.2012 – 04.2013",
      projects: [
        {
          role: "Junior Web Developer / Publisher",
          name: "maintenance of corporate websites and forms",
          period: "07.2012 – 04.2013",
          bullets: [],
          tags: ["HTML", "CSS3", "JavaScript", "jQuery"],
        },
      ],
    },
  ],
};

const personalProjects: Record<Locale, PersonalProject[]> = {
  pl: [
    {
      title: "Bella Mąka (bellamaka.pl)",
      period: "09.2026",
      repoUrl: "https://github.com/grzeg/bella-maka",
      bullets: [
        "Dwujęzyczna (PL/EN) strona lokalnej pizzerii, zbudowana z użyciem Claude Code. Wygląd strony opisałem sam, projekt graficzny przygotował Claude Code.",
        "Kilka agentów Claude Code pracowało równolegle w Herdr, z różnymi dostawcami AI (Claude, DeepSeek). Używałem tu własnych skilli i skilli Anthropic oraz MCP (Context7, Exa, Vercel). Zasady projektu dla agentów są w AGENTS.md i CLAUDE.md, a zmiany od AI pilnują testy (Vitest, Playwright), hooki i CI.",
        "Lighthouse: ok. 100 pkt w każdej kategorii, także w dostępności.",
      ],
      tags: [
        "Next.js",
        "TypeScript",
        "Tailwind CSS",
        "shadcn/ui",
        "Sanity",
        "Storybook",
        "Vitest",
        "Playwright",
        "Vercel",
        "Claude Code",
        "Herdr",
      ],
    },
  ],
  en: [
    {
      title: "Bella Mąka (bellamaka.pl)",
      period: "09.2026",
      repoUrl: "https://github.com/grzeg/bella-maka",
      bullets: [
        "Bilingual (PL/EN) website for a local pizzeria, built with Claude Code. I described the look myself; Claude Code prepared the visual design.",
        "Ran several Claude Code agents in parallel in Herdr, with different AI providers (Claude, DeepSeek). Used my own skills and Anthropic's, plus MCP servers (Context7, Exa, Vercel). Project rules for agents live in AGENTS.md and CLAUDE.md; tests (Vitest, Playwright), hooks and CI guard AI changes.",
        "Lighthouse: about 100 in every category, accessibility included.",
      ],
      tags: [
        "Next.js",
        "TypeScript",
        "Tailwind CSS",
        "shadcn/ui",
        "Sanity",
        "Storybook",
        "Vitest",
        "Playwright",
        "Vercel",
        "Claude Code",
        "Herdr",
      ],
    },
  ],
};

const education: Record<Locale, Education> = {
  pl: {
    school: "Politechnika Wrocławska",
    degrees: [
      {
        degree: "Teleinformatyka (mgr inż.)",
        years: "2007 – 2012",
        note: "Wydział Informatyki i Telekomunikacji (dawniej Wydział Elektroniki)",
      },
      {
        degree: "Zarządzanie (licencjat)",
        years: "2010 – 2013",
        note: "Wydział Zarządzania (dawniej Wydział Informatyki i Zarządzania)",
      },
    ],
  },
  en: {
    school: "Wrocław University of Science and Technology",
    degrees: [
      {
        degree: "Teleinformatics (MEng)",
        years: "2007 – 2012",
        note: "Faculty of Information and Communication Technology (formerly Faculty of Electronics)",
      },
      {
        degree: "Management (Bachelor's degree)",
        years: "2010 – 2013",
        note: "Faculty of Management (formerly Faculty of Computer Science and Management)",
      },
    ],
  },
};

const languages: Record<Locale, Language[]> = {
  pl: [
    {
      name: "Polski",
      level: "ojczysty",
    },
    {
      name: "Angielski",
      level: "C1",
    },
    {
      name: "Niemiecki",
      level: "B1",
    },
  ],
  en: [
    {
      name: "Polish",
      level: "native",
    },
    {
      name: "English",
      level: "C1",
    },
    {
      name: "German",
      level: "B1",
    },
  ],
};

const certifications: Record<Locale, Certification[]> = {
  pl: [
    {
      name: "Google Cloud Generative AI Leader",
      date: "06.2026",
    },
    {
      name: "Professional Scrum Master I (PSM I)",
      date: "10.2016",
    },
    {
      name: "Kurs 10xdevs (3. edycja): część Builder",
      date: "09.2026",
    },
  ],
  en: [
    {
      name: "Google Cloud Generative AI Leader",
      date: "06.2026",
    },
    {
      name: "Professional Scrum Master I (PSM I)",
      date: "10.2016",
    },
    {
      name: "10xdevs course (3rd edition): Builder part",
      date: "09.2026",
    },
  ],
};

/** The employer of the newest role that is still open; undefined once every role has ended. */
export function currentEmployer(entries: CareerEntry[]): string | undefined {
  return entries.find((entry) => /(present|obecnie)$/.test(entry.period))?.company;
}

export function getCareer(locale: Locale): CareerEntry[] {
  return career[locale];
}

export function getPersonalProjects(locale: Locale): PersonalProject[] {
  return personalProjects[locale];
}

export function getEducation(locale: Locale): Education {
  return education[locale];
}

export function getLanguages(locale: Locale): Language[] {
  return languages[locale];
}

export function getCertifications(locale: Locale): Certification[] {
  return certifications[locale];
}

export function getEcosystem(): EcosystemItem[] {
  return ecosystem;
}
