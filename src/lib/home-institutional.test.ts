import { describe, expect, it } from "vitest";
import { getSubsidiary } from "./ecosystem";
import {
  HERO_METRICS,
  HOME_FAQ,
  LIVE_PLATFORM_ORDER,
  PLATFORM_COPY,
  PLATFORM_GROUPS,
  ROADMAP_BADGE,
  ROADMAP_COPY,
  ROADMAP_ORDER,
  TRUST_PILLARS,
} from "./home-institutional";

describe("institutional landing content", () => {
  it("keeps the five live platforms in brief order", () => {
    expect([...LIVE_PLATFORM_ORDER]).toEqual([
      "agency",
      "academy",
      "shopos",
      "schoolos",
      "farmfund",
    ]);
  });

  it("links each live platform to its exact ndhnet.com subdomain", () => {
    for (const id of LIVE_PLATFORM_ORDER) {
      const subsidiary = getSubsidiary(id);
      expect(subsidiary.state).toBe("live");
      expect(subsidiary.href).toBe(`https://${id}.ndhnet.com`);
      expect(subsidiary.external).toBe(true);
    }
  });

  it("uses the four required filter tabs", () => {
    expect(PLATFORM_GROUPS.map((tab) => tab.label)).toEqual([
      "All",
      "NDH Suite",
      "Tech & AI",
      "Agri & Impact",
    ]);
    expect(PLATFORM_COPY.shopos.group).toBe("suite");
    expect(PLATFORM_COPY.schoolos.group).toBe("suite");
    expect(PLATFORM_COPY.agency.group).toBe("tech");
    expect(PLATFORM_COPY.academy.group).toBe("tech");
    expect(PLATFORM_COPY.farmfund.group).toBe("agri");
  });

  it("states the institutional copy for every live card", () => {
    expect(PLATFORM_COPY.agency.blurb).toBe(
      "Custom websites, branding, and full-stack software engineering for businesses.",
    );
    expect(PLATFORM_COPY.academy.blurb).toBe(
      "Practical tech and AI skills with verifiable digital certificates.",
    );
    expect(PLATFORM_COPY.shopos.blurb).toBe(
      "All-in-one online storefront operating system on simple monthly or yearly plans.",
    );
    expect(PLATFORM_COPY.schoolos.blurb).toBe(
      "Complete school management: student records, grading, report cards, fees, and parent WhatsApp alerts.",
    );
    expect(PLATFORM_COPY.farmfund.blurb).toBe(
      "Fund verified agricultural cycles with open expense ledgers and harvest profit sharing.",
    );
  });

  it("lists the seven roadmap platforms with In Development badges", () => {
    expect([...ROADMAP_ORDER]).toEqual([
      "mall",
      "cloud",
      "express",
      "pay",
      "travel",
      "health",
      "foundation",
    ]);
    expect(ROADMAP_BADGE).toBe("In Development");
    for (const id of ROADMAP_ORDER) {
      expect(ROADMAP_COPY[id].length).toBeGreaterThan(10);
      expect(getSubsidiary(id).state).toBe("coming");
    }
  });

  it("shows four hero metrics with the required values", () => {
    expect(HERO_METRICS).toHaveLength(4);
    expect(HERO_METRICS.map((m) => m.value)).toEqual(["5", "60+", "Sokoto HQ", "24/7"]);
    expect(HERO_METRICS.map((m) => m.label)).toEqual([
      "Live Platforms",
      "Tech & AI Courses",
      "Global Delivery",
      "Direct Support",
    ]);
  });

  it("covers uptime, privacy and engineering support", () => {
    expect(TRUST_PILLARS.map((pillar) => pillar.title)).toEqual([
      "High Uptime & Cloud Reliability",
      "Data Privacy & Security",
      "Dedicated Engineering Support",
    ]);
    for (const pillar of TRUST_PILLARS) expect(pillar.body.length).toBeGreaterThan(40);
  });

  it("publishes real FAQ answers for the FAQPage schema", () => {
    expect(HOME_FAQ.length).toBeGreaterThanOrEqual(5);
    for (const item of HOME_FAQ) {
      expect(item.q.trim().length).toBeGreaterThan(8);
      expect(item.a.trim().length).toBeGreaterThan(40);
    }
    expect(HOME_FAQ.some((item) => item.a.includes("contact@ndhnet.com"))).toBe(true);
    expect(HOME_FAQ.some((item) => item.a.includes("+234 902 993 2794"))).toBe(true);
  });
});
