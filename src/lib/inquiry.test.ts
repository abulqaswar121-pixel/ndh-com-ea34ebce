import { describe, expect, it } from "vitest";
import {
  EMPTY_INQUIRY,
  INQUIRY_EVENT,
  INQUIRY_TOPICS,
  buildInquiryMailto,
  buildInquiryMessage,
  buildInquiryWhatsapp,
  openInquiry,
} from "./inquiry";

const draft = {
  name: "Amina Bello",
  email: "amina@example.com",
  country: "Nigeria",
  topic: "Custom Web Engineering" as const,
  message: "We need a storefront and an AI support desk.",
};

describe("global inquiry form", () => {
  it("offers exactly the five required topics, in order", () => {
    expect([...INQUIRY_TOPICS]).toEqual([
      "Software Solutions",
      "Custom Web Engineering",
      "Academy for Teams",
      "Agri Investment",
      "Partnership",
    ]);
  });

  it("starts empty with the first topic preselected", () => {
    expect(EMPTY_INQUIRY.topic).toBe(INQUIRY_TOPICS[0]);
    expect(EMPTY_INQUIRY.name).toBe("");
  });

  it("builds a mailto to the official mailbox with every field", () => {
    const href = buildInquiryMailto(draft);
    expect(href.startsWith("mailto:contact@ndhnet.com?")).toBe(true);
    expect(href).toContain(encodeURIComponent("NDH inquiry — Custom Web Engineering"));
    const body = decodeURIComponent(href.split("&body=")[1] ?? "");
    expect(body).toContain("Amina Bello");
    expect(body).toContain("amina@example.com");
    expect(body).toContain("Nigeria");
    expect(body).toContain("We need a storefront and an AI support desk.");
  });

  it("summarises the draft in a stable field order", () => {
    const message = buildInquiryMessage(draft);
    expect(message.split("\n")[0]).toBe("Topic: Custom Web Engineering");
    expect(message).toContain("Country / region: Nigeria");
    expect(message.trimEnd().endsWith("— Sent from ndhnet.com")).toBe(true);
  });

  it("prefills an international WhatsApp message", () => {
    const href = buildInquiryWhatsapp(draft);
    expect(href.startsWith("https://wa.me/")).toBe(true);
    expect(decodeURIComponent(href)).toContain("Amina Bello");
  });

  it("never throws when dispatched without a browser window", () => {
    expect(() => openInquiry("hero")).not.toThrow();
    expect(INQUIRY_EVENT).toBe("ndh:inquiry");
  });
});
