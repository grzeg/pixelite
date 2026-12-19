import { Apple, ChevronRight, ExternalLink } from "lucide-react";
import { Fragment, type CSSProperties } from "react";
import { siClaudecode, siJetbrains } from "simple-icons";

import { Badge } from "@/components/ui/badge";
import type {
  Bullet,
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

function BulletList({ items }: { items: Bullet[] }) {
  if (items.length === 0) return null;
  return (
    <ul className="mt-2 flex list-disc flex-col gap-1.5 pl-4 text-sm text-muted-foreground">
      {items.map((item) =>
        typeof item === "string" ? (
          <li key={item}>{item}</li>
        ) : (
          <li key={item.text}>
            {item.text}
            <ul className="mt-1.5 flex list-[circle] flex-col gap-1.5 pl-4">
              {item.items.map((sub) => (
                <li key={sub}>{sub}</li>
              ))}
            </ul>
          </li>
        ),
      )}
    </ul>
  );
}

// The spine thickens, warms up and its node grows with the level: the line itself shows the
// climb from junior to senior. Width, node size and colour live in one spec, so the line of a
// stage and the bridge that tapers into the next stage use exactly the same values.
const levelSpec: Record<Level, { spine: number; node: string; color: string }> = {
  junior: {
    spine: 1,
    node: "0.5rem",
    color: "color-mix(in oklab, var(--foreground) 25%, var(--background))",
  },
  mid: {
    spine: 2,
    node: "0.75rem",
    color: "color-mix(in oklab, var(--foreground) 50%, var(--background))",
  },
  senior: { spine: 4, node: "1rem", color: "var(--brand-orange)" },
};

const levelStyle: Record<Level, { title: string; node: string }> = {
  junior: {
    title: "text-sm font-medium",
    node: "bg-background ring-1 ring-foreground/40",
  },
  mid: {
    title: "text-base font-semibold",
    node: "bg-foreground/70",
  },
  senior: {
    title: "text-xl font-semibold",
    node: "bg-brand-orange ring-4 ring-background",
  },
};

// Left edge of a line of this width, in whole pixels (-1, -1, -2 for 1, 2, 4px): the line stays
// on the pixel grid and is not blurred by a half-pixel offset. Lines and bridge share it.
function edge(spine: number): number {
  return Math.floor(-spine / 2);
}

function levelVars(level: Level): CSSProperties {
  const { spine, node, color } = levelSpec[level];
  return {
    "--spine": `${spine}px`,
    "--edge": `${edge(spine)}px`,
    "--node": node,
    "--c": color,
  } as CSSProperties;
}

// Every spine is centred (to the whole pixel) on the left edge of its column, so lines of
// different widths share one axis and the bridge can taper between them without a kink.
// Colours are opaque: translucent ones would darken wherever two pieces overlap.
const spineLine =
  "before:absolute before:top-0 before:bottom-0 before:left-(--edge) before:w-(--spine) before:bg-(--c) before:content-['']";

// On a phone the stage title sits above its entries; the line runs beside it too, so it never breaks.
const mobileSpineLine =
  "max-sm:before:absolute max-sm:before:top-0 max-sm:before:bottom-0 max-sm:before:left-(--edge) max-sm:before:w-(--spine) max-sm:before:bg-(--c) max-sm:before:content-['']";

/** A trapezoid that carries the line from one stage's width and colour into the next one's. */
function Bridge({ from, to }: { from: Level; to: Level }) {
  const a = levelSpec[from];
  const b = levelSpec[to];
  // The box spans the widest line; x = 0 is its left edge, the column axis is at `origin`.
  const origin = -edge(Math.max(a.spine, b.spine));
  const x = (spine: number) => [origin + edge(spine), origin + edge(spine) + spine];
  const [a0, a1] = x(a.spine);
  const [b0, b1] = x(b.spine);
  return (
    <div aria-hidden="true" className="grid grid-cols-1 gap-x-8 sm:grid-cols-[9.5rem_1fr]">
      <div className="relative h-8 sm:col-start-2">
        <span
          // 1px overlap at both ends hides the hairline a fractional section height would leave.
          className="absolute -inset-y-px"
          style={{
            left: edge(Math.max(a.spine, b.spine)),
            width: Math.max(a.spine, b.spine),
            backgroundImage: `linear-gradient(in oklab to bottom, ${a.color}, ${b.color})`,
            clipPath: `polygon(${a0}px 0, ${a1}px 0, ${b1}px 100%, ${b0}px 100%)`,
          }}
        />
      </div>
    </div>
  );
}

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
    : item.role !== stageTitle && !item.name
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
  fadeOut,
}: {
  item: TimelineItem;
  level: Level;
  stageTitle: string;
  initiativesLabel: string;
  open: boolean;
  /** The oldest entry: its line fades out into the past instead of stopping. */
  fadeOut: boolean;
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
    <li
      className={`relative pb-5 pl-6 ${spineLine} ${fadeOut ? "before:mask-[linear-gradient(to_bottom,black_55%,transparent)]" : ""}`}
    >
      <span
        aria-hidden="true"
        className={`absolute top-1 left-0 size-(--node) -translate-x-1/2 rounded-full ${item.initiative ? "bg-background ring-2 ring-brand-orange" : style.node}`}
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
        {stages.map((stage, stageIndex) => {
          const next = stages[stageIndex + 1];
          return (
            <Fragment key={`${stage.level}-${stage.period}`}>
              <section
                aria-labelledby={`stage-${stageIndex}`}
                style={levelVars(stage.level)}
                className="grid grid-cols-1 gap-x-8 sm:grid-cols-[9.5rem_1fr]"
              >
                <div
                  className={`relative pb-3 max-sm:pl-6 sm:sticky sm:top-6 sm:self-start sm:pb-0 ${mobileSpineLine}`}
                >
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
                      fadeOut={!next && itemIndex === stage.items.length - 1}
                    />
                  ))}
                </ol>
              </section>
              {next ? <Bridge from={stage.level} to={next.level} /> : null}
            </Fragment>
          );
        })}
      </div>

      {personalProjects.length > 0 ? (
        <div className="flex flex-col gap-3 border-t border-border pt-4">
          <h3 className="text-sm font-semibold">{personalProjectsLabel}</h3>
          {personalProjects.map((project) => (
            <div key={project.title}>
              <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
                <span className="flex flex-wrap items-baseline gap-x-3">
                  <span className="text-sm font-medium">{project.title}</span>
                  {project.repoUrl ? (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-sm text-xs text-primary underline-offset-2 outline-none hover:underline focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      GitHub
                      <ExternalLink aria-hidden="true" className="size-3" />
                    </a>
                  ) : null}
                </span>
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
