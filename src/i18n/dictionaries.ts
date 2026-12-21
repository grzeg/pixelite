import type { Locale } from "@/i18n/config";

export type Dictionary = {
  nav: { main: string; portfolio: string; blog: string; kontakt: string };
  home: {
    tagline: string;
  };
  portfolio: {
    title: string;
    aboutLabel: string;
    about: string[];
    experienceLabel: string;
    educationLabel: string;
    languagesLabel: string;
    certificationsLabel: string;
    ecosystemLabel: string;
    initiativesLabel: string;
    personalProjectsLabel: string;
  };
  blog: {
    title: string;
    comingSoon: string;
    filterLabel: string;
    allCategories: string;
    readPost: string;
    minRead: string;
    latest: string;
  };
  kontakt: {
    title: string;
    intro: string;
    location: string;
    responseTime: string;
    openTo: string;
    emailButton: string;
  };
  meta: {
    homeTitle: string;
    homeDescription: string;
    portfolioTitle: string;
    portfolioDescription: string;
    blogTitle: string;
    blogDescription: string;
    kontaktTitle: string;
    kontaktDescription: string;
  };
  cookies: {
    message: string;
    accept: string;
    reject: string;
  };
};

const pl: Dictionary = {
  nav: { main: "Główna", portfolio: "Portfolio", blog: "Blog", kontakt: "Kontakt" },
  home: {
    tagline: "Senior Frontend Developer (React, Next.js, TypeScript)",
  },
  portfolio: {
    title: "Portfolio",
    aboutLabel: "O mnie",
    about: [
      "Senior Frontend Developer z ponad 14-letnim stażem, z czego ponad 9 lat w React. Pracowałem w firmach różnej wielkości: od startupów i software house'ów po korporacje, miałem też epizod z freelancingiem. W ostatnich latach skupiam się na e-commerce (branża nikotynowa, turystyka): SEO/CRO, Core Web Vitals, testy A/B w Optimizely i bezpieczne płatności. Od 2019 w Xebii (wcześniej PGS Software).",
      "Cenię pracę w zgranym zespole bardziej niż same technologie. Mam opinię solidnego, spokojnego, dokładnego i koncyliacyjnego developera, który cierpliwie tłumaczy. Pomagam innym się rozwijać przez code review, onboarding i wewnętrzną gildię React.js, którą moderuję (15–30+ uczestników). Najbardziej lubię migracje legacy code do nowoczesnych rozwiązań, im cięższy przypadek, tym lepiej. W Avrze widok po widoku przenosiłem platformę ze spaghetti code w jQuery i CSS opartego na sprite'ach do widoków SPA w React. Ostatnio: ponad 4000 przekierowań z Akamai do Contentful.",
      "Codziennie korzystam z AI (Claude Code, GitHub Copilot) przy implementacji, testach, code review i dokumentacji. Kod od agentów kontroluję zasadami projektu, hookami, testami i CI, ale ostatnie słowo należy do mnie: sam przeglądam zmiany i klikam merge.",
      "Szukam zespołu produktowego, najlepiej na dłużej, zdalnie lub hybrydowo (Wrocław), dostępny od 01.2027. Porozmawiajmy.",
      "Stack: React, Next.js (SSR, SSG, ISR, CSR, RSC), TypeScript, Tailwind CSS, TanStack Query, Jest, Cypress / Playwright, Storybook, Contentful, Optimizely.",
    ],
    experienceLabel: "Przebieg kariery",
    educationLabel: "Wykształcenie",
    languagesLabel: "Języki obce",
    certificationsLabel: "Certyfikaty i kursy",
    ecosystemLabel: "Środowisko pracy",
    initiativesLabel: "Inicjatywy wewnętrzne",
    personalProjectsLabel: "Projekty własne",
  },
  blog: {
    title: "Blog",
    comingSoon: "Nowe wpisy już wkrótce — wpadnij tu ponownie za jakiś czas.",
    filterLabel: "Kategorie",
    allCategories: "Wszystkie",
    readPost: "Czytaj wpis",
    minRead: "min czytania",
    latest: "Najnowszy wpis",
  },
  kontakt: {
    title: "Kontakt",
    intro: "Najprościej: napisz maila albo znajdź mnie na LinkedIn.",
    location: "Wrocław, Polska · CET",
    responseTime: "Zwykle odpowiadam w ciągu 24–48h.",
    openTo:
      "Szukam zespołu produktowego, z którym zwiążę się na dłużej. Praca zdalna lub hybrydowa (Wrocław), B2B lub umowa o pracę. Dostępny od stycznia 2027 (do negocjacji).",
    emailButton: "Napisz e-mail",
  },
  meta: {
    homeTitle: "Pixelite",
    homeDescription:
      "Grzegorz Martowski — Senior Frontend Developer (React, Next.js, TypeScript). Ponad 14 lat doświadczenia: e-commerce, SEO/CRO, płatności.",
    portfolioTitle: "Portfolio",
    portfolioDescription:
      "Przebieg kariery Grzegorza Martowskiego — Senior Frontend Developer, ponad 14 lat doświadczenia, prawie 10 lat w React.js.",
    blogTitle: "Blog",
    blogDescription:
      "Notatki techniczne o React, Next.js, e-commerce i pracy z AI w codziennym developmencie.",
    kontaktTitle: "Kontakt",
    kontaktDescription:
      "Skontaktuj się z Grzegorzem Martowskim — Senior Frontend Developer specjalizujący się w e-commerce.",
  },
  cookies: {
    message:
      "Używamy plików cookie do analityki odwiedzin strony. Możesz zaakceptować lub odrzucić.",
    accept: "Akceptuję",
    reject: "Odrzuć",
  },
};

const en: Dictionary = {
  nav: { main: "Main", portfolio: "Portfolio", blog: "Blog", kontakt: "Contact" },
  home: {
    tagline: "Senior Frontend Developer (React, Next.js, TypeScript)",
  },
  portfolio: {
    title: "Portfolio",
    aboutLabel: "About",
    about: [
      "Senior Frontend Developer with 14+ years of experience, 9+ of them with React. I have worked in companies of every size, from startups and software houses to large corporations, and I also freelanced. In recent years I have focused on e-commerce (nicotine industry, travel): SEO/CRO, Core Web Vitals, A/B tests in Optimizely and secure payment flows. Since 2019 at Xebia (formerly PGS Software).",
      "I value a close-knit team more than any particular technology. People describe me as solid, calm, thorough and conciliatory, and as someone who explains things patiently. I help others grow through code reviews, onboarding and the internal React.js guild I moderate (15–30+ attendees). My favorite work is migrating legacy code to modern solutions, and the harder the case, the better. At Avra, I moved a platform view by view from jQuery spaghetti and sprite-based CSS to React SPA views. Most recently: 4,000+ redirects from Akamai to Contentful.",
      "I use AI daily (Claude Code, GitHub Copilot) for implementation, tests, code review and documentation. I control agent-written code with project rules, hooks, tests and CI, but the last word is mine: I read the changes myself and click merge.",
      "I am looking for a product team, ideally for the long term, remote or hybrid from Wrocław, available from 01.2027. Let's talk.",
      "Stack: React, Next.js (SSR, SSG, ISR, CSR, RSC), TypeScript, Tailwind CSS, TanStack Query, Jest, Cypress / Playwright, Storybook, Contentful, Optimizely.",
    ],
    experienceLabel: "Career",
    educationLabel: "Education",
    languagesLabel: "Languages",
    certificationsLabel: "Certifications and courses",
    ecosystemLabel: "Working environment",
    initiativesLabel: "Internal initiatives",
    personalProjectsLabel: "Personal projects",
  },
  blog: {
    title: "Blog",
    comingSoon: "New posts coming soon — check back later.",
    filterLabel: "Categories",
    allCategories: "All",
    readPost: "Read post",
    minRead: "min read",
    latest: "Latest post",
  },
  kontakt: {
    title: "Contact",
    intro: "Easiest way: send an email or find me on LinkedIn.",
    location: "Wrocław, Poland · CET",
    responseTime: "I usually reply within 24–48 hours.",
    openTo:
      "Looking for a product team I can commit to for the long term. Remote or hybrid (Wrocław), B2B contract or employment contract. Available from January 2027 (negotiable).",
    emailButton: "Send email",
  },
  meta: {
    homeTitle: "Pixelite",
    homeDescription:
      "Grzegorz Martowski — Senior Frontend Developer (React, Next.js, TypeScript). Over 14 years of experience: e-commerce, SEO/CRO, payments.",
    portfolioTitle: "Portfolio",
    portfolioDescription:
      "Career history of Grzegorz Martowski — Senior Frontend Developer, over 14 years of experience, almost 10 years with React.js.",
    blogTitle: "Blog",
    blogDescription:
      "Technical notes on React, Next.js, e-commerce, and working with AI in day-to-day development.",
    kontaktTitle: "Contact",
    kontaktDescription:
      "Get in touch with Grzegorz Martowski — Senior Frontend Developer specializing in e-commerce.",
  },
  cookies: {
    message: "We use cookies for site visit analytics. You can accept or decline.",
    accept: "Accept",
    reject: "Decline",
  },
};

const dictionaries: Record<Locale, Dictionary> = { pl, en };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}
