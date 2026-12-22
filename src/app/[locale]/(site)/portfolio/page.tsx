import { notFound } from "next/navigation";

import { CareerTimeline } from "@/components/career/career-timeline";
import {
  getCertifications,
  getEcosystem,
  getEducation,
  getLanguages,
  getPersonalProjects,
} from "@/content/career";
import { siteConfig } from "@/config/site";
import { getTimeline } from "@/content/timeline";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { pageMetadata } from "@/i18n/metadata";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const dict = getDictionary(locale);
  return pageMetadata({
    locale,
    path: "/portfolio",
    title: dict.meta.portfolioTitle,
    description: dict.meta.portfolioDescription,
  });
}

export default async function PortfolioPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) {
    notFound();
  }
  const dict = getDictionary(locale);
  const stages = getTimeline(locale);
  const education = getEducation(locale);
  const languages = getLanguages(locale);
  const certifications = getCertifications(locale);
  const personalProjects = getPersonalProjects(locale);
  const ecosystem = getEcosystem();

  return (
    <div className="flex flex-col gap-10">
      <h1 className="text-2xl font-medium">{dict.portfolio.title}</h1>

      <div>
        <h2 className="mb-4 text-sm font-medium tracking-wide text-muted-foreground uppercase">
          {dict.portfolio.aboutLabel}
        </h2>
        <div className="flex max-w-2xl flex-col gap-4">
          {dict.portfolio.about.map((paragraph) =>
            typeof paragraph === "string" ? (
              <p key={paragraph}>{paragraph}</p>
            ) : (
              <p key={paragraph.link}>
                {paragraph.before}
                <a
                  href={siteConfig.aiWorkbenchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-sm text-primary underline underline-offset-2 outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  {paragraph.link}
                </a>
                {paragraph.after}
              </p>
            ),
          )}
        </div>
      </div>

      <div>
        <h2 className="mb-4 text-sm font-medium tracking-wide text-muted-foreground uppercase">
          {dict.portfolio.experienceLabel}
        </h2>
        <CareerTimeline
          stages={stages}
          initiativesLabel={dict.portfolio.initiativesLabel}
          personalProjects={personalProjects}
          personalProjectsLabel={dict.portfolio.personalProjectsLabel}
          education={education}
          educationLabel={dict.portfolio.educationLabel}
          languages={languages}
          languagesLabel={dict.portfolio.languagesLabel}
          certifications={certifications}
          certificationsLabel={dict.portfolio.certificationsLabel}
          ecosystem={ecosystem}
          ecosystemLabel={dict.portfolio.ecosystemLabel}
        />
      </div>
    </div>
  );
}
