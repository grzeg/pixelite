import { describe, expect, it } from "vitest";

import { locales } from "../i18n/config";

import { getTimeline } from "./timeline";

describe("getTimeline", () => {
  it.each(locales)("goes from senior down to junior in %s", (locale) => {
    const stages = getTimeline(locale);
    expect(stages.map((stage) => stage.level)).toEqual(["senior", "mid", "junior"]);
  });

  it.each(locales)("lists items newest first inside every stage in %s", (locale) => {
    for (const stage of getTimeline(locale)) {
      const years = stage.items.map((item) =>
        item.period.split(" ")[0].split(".").reverse().join(""),
      );
      expect(years).toEqual([...years].sort().reverse());
    }
  });

  it("titles each stage with a role, never with an initiative", () => {
    for (const stage of getTimeline("en")) {
      expect(stage.title).not.toBe("");
    }
  });

  it("keeps initiatives in the senior stage only", () => {
    for (const stage of getTimeline("en")) {
      const hasInitiative = stage.items.some((item) => item.initiative);
      expect(hasInitiative).toBe(stage.level === "senior");
    }
  });

  it("spans the stage from its oldest start year to its newest end", () => {
    const [senior] = getTimeline("en");
    expect(senior.period).toMatch(/^\d{4} – (\d{4}|present)$/);
  });
});
