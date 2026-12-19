import type { Locale } from "@/i18n/config";

import { getCareer, type Bullet } from "./career";

export type Level = "junior" | "mid" | "senior";

export type TimelineItem = {
  company: string;
  role: string;
  /** Project the role belonged to. */
  name?: string;
  period: string;
  bullets: Bullet[];
  tags: string[];
  /** An internal initiative running alongside the job, not a role of its own. */
  initiative?: boolean;
};

export type TimelineStage = {
  level: Level;
  /** Role title of the stage, e.g. "Senior Frontend Developer". */
  title: string;
  /** Years only, e.g. "2014 – 2022". */
  period: string;
  /** Newest first. */
  items: TimelineItem[];
};

const MONTH_YEAR = /^\d{2}\.\d{4}$/;

// "03.2026 – obecnie" → "202603", sortable.
function startKey(period: string): string {
  const [month, year] = period.split(" ")[0].split(".");
  return `${year}${month}`;
}

function startYear(period: string): string {
  return period.split(" ")[0].split(".")[1];
}

// "10.2022 – 04.2024" → "2024"; "03.2026 – obecnie" → "obecnie"; "05.2014" → "2014".
function endLabel(period: string): string {
  const parts = period.split(" – ");
  const last = parts[parts.length - 1];
  return MONTH_YEAR.test(last) ? last.slice(3) : last;
}

function levelOf(item: TimelineItem): Level {
  if (item.initiative) return "senior";
  if (/^junior/i.test(item.role)) return "junior";
  if (/^senior/i.test(item.role)) return "senior";
  return "mid";
}

// "Xebia (formerly PGS Software)" → "Xebia": repeated on every row, the full name is too long.
function shortName(company: string): string {
  return company.replace(/\s*\(.*\)$/, "");
}

/** Flattens the career into roles and groups consecutive roles of one level into stages. */
export function getTimeline(locale: Locale): TimelineStage[] {
  const items: TimelineItem[] = getCareer(locale).flatMap((entry) => [
    ...entry.projects.map((project) => ({
      company: shortName(entry.company),
      role: project.role,
      name: project.name,
      period: project.period,
      bullets: project.bullets,
      tags: project.tags,
    })),
    ...(entry.initiatives ?? []).map((initiative) => ({
      company: initiative.title,
      role: "",
      period: initiative.period,
      bullets: initiative.bullets,
      tags: initiative.tags,
      initiative: true,
    })),
  ]);

  // Array.prototype.sort is stable, so equal start dates keep their source order.
  items.sort((a, b) => startKey(b.period).localeCompare(startKey(a.period)));

  const stages: TimelineStage[] = [];
  for (const item of items) {
    const level = levelOf(item);
    const current = stages[stages.length - 1];
    if (current?.level === level) {
      current.items.push(item);
    } else {
      stages.push({ level, title: item.role, period: "", items: [item] });
    }
  }

  for (const stage of stages) {
    const newest = stage.items[0];
    const oldest = stage.items[stage.items.length - 1];
    stage.title = stage.items.find((item) => !item.initiative)?.role ?? stage.title;
    stage.period = `${startYear(oldest.period)} – ${endLabel(newest.period)}`;
  }

  return stages;
}
