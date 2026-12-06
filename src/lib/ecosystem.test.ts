import { describe, expect, it } from "vitest";
import { ECOSYSTEM_CATEGORIES, SUBSIDIARIES, filterSubsidiaries } from "./ecosystem";
import { resolveStudioTab } from "./studio/access";

describe("NDH business groupings", () => {
  it("organizes all twelve businesses into the four clear categories", () => {
    expect(ECOSYSTEM_CATEGORIES.map((c) => c.label)).toEqual([
      "Tech & Digital Work",
      "Business Software",
      "Commerce & Payments",
      "Agri, Living & Impact",
    ]);

    expect(filterSubsidiaries("tech-work").map((s) => s.id)).toEqual(["academy", "agency"]);
    expect(filterSubsidiaries("software").map((s) => s.id)).toEqual([
      "shopos",
      "schoolos",
      "cloud",
    ]);
    expect(filterSubsidiaries("commerce").map((s) => s.id)).toEqual(["mall", "express", "pay"]);
    expect(filterSubsidiaries("impact").map((s) => s.id)).toEqual([
      "farmfund",
      "travel",
      "health",
      "foundation",
    ]);

    const assigned = ECOSYSTEM_CATEGORIES.flatMap((c) => filterSubsidiaries(c.id).map((s) => s.id));
    expect(new Set(assigned).size).toBe(SUBSIDIARIES.length);
  });
});

describe("Studio non-admin tab guard", () => {
  it("falls back from daily to captions for non-admin staff so the screen never opens blank", () => {
    expect(resolveStudioTab("daily", false)).toBe("captions");
    expect(resolveStudioTab("daily", true)).toBe("daily");
    expect(resolveStudioTab("motion", false)).toBe("motion");
  });
});