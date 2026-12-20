import type { Locale } from "@/i18n/config";

export type Dictionary = {
  nav: { main: string; portfolio: string; blog: string; kontakt: string };
  home: {
    tagline: string;
  };
  portfolio: {
    title: string;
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
    intro: string;
    comingSoon: string;
    filterLabel: string;
    allCategories: string;
    readPost: string;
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
    intro: "Notatki techniczne — dla ludzi, którzy budują podobne rzeczy.",
    comingSoon: "Nowe wpisy już wkrótce — wpadnij tu ponownie za jakiś czas.",
    filterLabel: "Kategorie",
    allCategories: "Wszystkie",
    readPost: "Czytaj wpis",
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
    intro: "Technical notes — for people building similar things.",
    comingSoon: "New posts coming soon — check back later.",
    filterLabel: "Categories",
    allCategories: "All",
    readPost: "Read post",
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
