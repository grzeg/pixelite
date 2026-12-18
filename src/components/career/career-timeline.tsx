import { Apple, ChevronRight } from "lucide-react";
import { siClaudecode, siJetbrains } from "simple-icons";

import { Badge } from "@/components/ui/badge";
import type {
  Certification,
  Education,
  EcosystemItem,
  Language,
  PersonalProject,
} from "@/content/career";
import type { Level, TimelineItem, TimelineStage } from "@/content/timeline";

function BrandIcon({ path, className }: { path: string; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d={path} />
    </svg>
  );
}

function EcosystemIcon({ icon, className }: { icon: EcosystemItem["icon"]; className?: string }) {
  switch (icon) {
    case "apple":
      return <Apple className={className} aria-hidden="true" />;
    case "webstorm":
      return <BrandIcon path={siJetbrains.path} className={className} />;
    case "claude":
      return <BrandIcon path={siClaudecode.path} className={className} />;
  }
}

function TagList({ tags }: { tags: string[] }) {
  if (tags.length === 0) return null;
  return (
    <div className="mt-2 flex flex-wrap gap-1.5">
      {tags.map((tag) => (
        <Badge key={tag} variant="tech">
          {tag}
        </Badge>
      ))}
    </div>
  );
}

function BulletList({ items }: { items: string[] }) {
  if (items.length === 0) return null;
  return (
    <ul className="mt-2 flex list-disc flex-col gap-1.5 pl-4 text-sm text-muted-foreground">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

// The spine thickens and its node grows with the level: the line itself shows the climb
// from junior to senior. --spine is the line width, --node the marker diameter.
const levelStyle: Record<Level, { line: string; title: string; node: string }> = {
  junior: {
    line: "border-foreground/25 [--spine:1px] [--node:0.5rem]",
    title: "text-sm font-medium",
    node: "bg-background ring-1 ring-foreground/40",
  },
  mid: {
    line: "border-foreground/50 [--spine:2px] [--node:0.75rem]",
    title: "text-base font-semibold",
    node: "bg-foreground/70",
  },
  senior: {
    line: "border-brand-orange [--spine:4px] [--node:1rem]",
    title: "text-xl font-semibold",
    node: "bg-brand-orange ring-4 ring-background",
  },
};

function ItemHeading({
  item,
  stageTitle,
  initiativesLabel,
}: {
  item: TimelineItem;
  stageTitle: string;
  initiativesLabel: string;
}) {
  const secondary = item.initiative
    ? initiativesLabel
    : item.role !== stageTitle
      ? item.role
      : null;
  return (
    <span className="flex min-w-0 flex-col">
      <span className="text-sm font-medium">
        {item.company}
        {item.name ? (
          <span className="font-normal text-muted-foreground"> · {item.name}</span>
        ) : null}
      </span>
      {secondary ? <span className="text-xs text-muted-foreground">{secondary}</span> : null}
    </span>
  );
}

function TimelineEntry({
  item,
  level,
  stageTitle,
  initiativesLabel,
  open,
}: {
  item: TimelineItem;
  level: Level;
  stageTitle: string;
  initiativesLabel: string;
  open: boolean;
}) {
  const style = levelStyle[level];
  const expandable = item.bullets.length > 0 || item.tags.length > 0;
  const heading = (
    <ItemHeading item={item} stageTitle={stageTitle} initiativesLabel={initiativesLabel} />
  );
  const period = (
    <span className="shrink-0 text-xs text-muted-foreground tabular-nums">{item.period}</span>
  );

  return (
    <li className={`relative border-l-(length:--spine) pb-5 pl-6 last:pb-0 ${style.line}`}>
      <span
        aria-hidden="true"
        className={`absolute top-1 left-[calc(var(--spine)/-2)] size-(--node) -translate-x-1/2 rounded-full ${item.initiative ? "bg-background ring-2 ring-brand-orange" : style.node}`}
      />
      {expandable ? (
        <details open={open} className="group">
          <summary className="flex cursor-pointer list-none items-start justify-between gap-3 rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-ring [&::-webkit-details-marker]:hidden">
            <span className="flex min-w-0 items-start gap-1.5">
              <ChevronRight
                aria-hidden="true"
                className="mt-0.5 size-3.5 shrink-0 text-muted-foreground transition-transform group-open:rotate-90"
              />
              {heading}
            </span>
            {period}
          </summary>
          <div className="pt-1 pl-5">
            <BulletList items={item.bullets} />
            <TagList tags={item.tags} />
          </div>
        </details>
      ) : (
        <div className="flex items-start justify-between gap-3">
          {heading}
          {period}
        </div>
      )}
    </li>
  );
}

// Career as a timeline, newest first: every stage (junior to senior) gets its own heading in a
// sticky left rail; personal projects and the education/languages/certifications/work
// environment strip follow underneath.
export function CareerTimeline({
  stages,
  initiativesLabel,
  personalProjects,
  personalProjectsLabel,
  education,
  educationLabel,
  languages,
  languagesLabel,
  certifications,
  certificationsLabel,
  ecosystem,
  ecosystemLabel,
}: {
  stages: TimelineStage[];
  initiativesLabel: string;
  personalProjects: PersonalProject[];
  personalProjectsLabel: string;
  education: Education;
  educationLabel: string;
  languages: Language[];
  languagesLabel: string;
  certifications: Certification[];
  certificationsLabel: string;
  ecosystem: EcosystemItem[];
  ecosystemLabel: string;
}) {
  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col">
        {stages.map((stage, stageIndex) => (
          <section
            key={`${stage.level}-${stage.period}`}
            aria-labelledby={`stage-${stageIndex}`}
            className="grid grid-cols-1 gap-x-8 gap-y-3 pb-6 last:pb-0 sm:grid-cols-[9.5rem_1fr]"
          >
            <div className="sm:sticky sm:top-6 sm:self-start">
              <h3 id={`stage-${stageIndex}`} className={levelStyle[stage.level].title}>
                {stage.title}
              </h3>
              <p className="text-xs text-muted-foreground tabular-nums">{stage.period}</p>
            </div>
            <ol className="flex flex-col">
              {stage.items.map((item, itemIndex) => (
                <TimelineEntry
                  key={`${item.company}-${item.period}`}
                  item={item}
                  level={stage.level}
                  stageTitle={stage.title}
                  initiativesLabel={initiativesLabel}
                  open={stageIndex === 0 && itemIndex === 0}
                />
              ))}
            </ol>
          </section>
        ))}
      </div>

      {personalProjects.length > 0 ? (
        <div className="flex flex-col gap-3 border-t border-border pt-4">
          <h3 className="text-sm font-semibold">{personalProjectsLabel}</h3>
          {personalProjects.map((project) => (
            <div key={project.title}>
              <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
                <span className="text-sm font-medium">{project.title}</span>
                <span className="text-xs text-muted-foreground tabular-nums">{project.period}</span>
              </div>
              <BulletList items={project.bullets} />
              <TagList tags={project.tags} />
            </div>
          ))}
        </div>
      ) : null}

      <div className="grid grid-cols-1 gap-5 border-t border-border pt-4 sm:grid-cols-4">
        <div>
          <p className="mb-2 text-xs font-medium tracking-wide text-muted-foreground uppercase">
            {educationLabel}
          </p>
          <p className="mb-1.5 text-sm">{education.school}</p>
          <ul className="flex flex-col gap-2">
            {education.degrees.map((entry) => (
              <li key={entry.degree} className="flex items-start gap-1.5 text-xs">
                <span className="text-muted-foreground">–</span>
                <span className="flex flex-col">
                  <span>{entry.degree}</span>
                  <span className="text-muted-foreground">{entry.years}</span>
                  {entry.note ? <span className="text-muted-foreground">{entry.note}</span> : null}
                </span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="mb-2 text-xs font-medium tracking-wide text-muted-foreground uppercase">
            {languagesLabel}
          </p>
          <ul className="flex flex-col gap-1.5">
            {languages.map((lang) => (
              <li key={lang.name} className="flex items-baseline gap-1.5 text-xs">
                <span className="text-muted-foreground">–</span>
                <span>{lang.name}</span>
                <Badge variant="tech" className="h-4 px-1.5 text-[10px]">
                  {lang.level}
                </Badge>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="mb-2 text-xs font-medium tracking-wide text-muted-foreground uppercase">
            {certificationsLabel}
          </p>
          <ul className="flex flex-col gap-2">
            {certifications.map((cert) => (
              <li key={cert.name} className="flex items-start gap-1.5 text-xs">
                <span className="text-muted-foreground">–</span>
                <span className="flex flex-col">
                  <span>{cert.name}</span>
                  <span className="text-muted-foreground">{cert.date}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="mb-2 text-xs font-medium tracking-wide text-muted-foreground uppercase">
            {ecosystemLabel}
          </p>
          <ul className="flex flex-col gap-2">
            {ecosystem.map((item) => (
              <li key={item.label} className="flex items-center gap-1.5 text-xs">
                <EcosystemIcon icon={item.icon} className="size-3.5 text-muted-foreground" />
                <span>{item.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
