import { describe, expect, it } from "vitest";

import { currentEmployer } from "./career";

const entry = (company: string, period: string) => ({ company, period, projects: [] });

describe("currentEmployer", () => {
  it.each(["01.2027 – present", "01.2027 – obecnie"])("names the employer of %s", (period) => {
    expect(currentEmployer([entry("New", period), entry("Old", "01.2019 – 12.2026")])).toBe("New");
  });

  it("is empty when every role has ended", () => {
    expect(currentEmployer([entry("Old", "01.2019 – 12.2026")])).toBeUndefined();
  });
});
