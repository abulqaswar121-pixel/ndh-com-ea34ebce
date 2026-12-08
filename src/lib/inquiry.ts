/**
 * Global inquiry ("Talk to Us") plumbing.
 *
 * The header, the hero and the closing band all open the same modal, which is
 * mounted once in the root route. Anything on the site can call `openInquiry()`
 * without importing the modal itself, so the trigger stays cheap and the modal
 * stays a single instance.
 */
import { BRAND } from "./brand";
import { whatsappLink } from "./whatsapp";

/** Window event the mounted <InquiryModal /> listens for. */
export const INQUIRY_EVENT = "ndh:inquiry";

/** Topics the institutional inquiry form offers. Order is intentional. */
export const INQUIRY_TOPICS = [
  "Software Solutions",
  "Custom Web Engineering",
  "Academy for Teams",
  "Agri Investment",
  "Partnership",
] as const;

export type InquiryTopic = (typeof INQUIRY_TOPICS)[number];

export type InquirySource = "header" | "hero" | "band" | "drawer" | "page";

export type InquiryDraft = {
  name: string;
  email: string;
  country: string;
  topic: InquiryTopic;
  message: string;
};

export const EMPTY_INQUIRY: InquiryDraft = {
  name: "",
  email: "",
  country: "",
  topic: INQUIRY_TOPICS[0],
  message: "",
};

export type InquiryRequest = { source: InquirySource; topic?: InquiryTopic };

/**
 * Open the global inquiry modal. Safe to call during SSR (no window) — it is a
 * no-op there so buttons can be used inside components that also render on the
 * server.
 */
export function openInquiry(source: InquirySource = "page", topic?: InquiryTopic): void {
  if (typeof window === "undefined") return;
  const detail: InquiryRequest = { source, ...(topic ? { topic } : {}) };
  window.dispatchEvent(new CustomEvent<InquiryRequest>(INQUIRY_EVENT, { detail }));
}

/** Plain-text summary shared by email and WhatsApp, in a stable field order. */
export function buildInquiryMessage(draft: InquiryDraft): string {
  return [
    `Topic: ${draft.topic}`,
    `Name: ${draft.name || "—"}`,
    `Work email: ${draft.email || "—"}`,
    `Country / region: ${draft.country || "—"}`,
    "",
    draft.message || "(No message yet)",
    "",
    "— Sent from ndhnet.com",
  ].join("\n");
}

/** `mailto:` link that hands the completed inquiry to the official mailbox. */
export function buildInquiryMailto(draft: InquiryDraft, to: string = BRAND.email): string {
  const subject = `NDH inquiry — ${draft.topic}`;
  return `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(
    buildInquiryMessage(draft),
  )}`;
}

/** WhatsApp deep link with the same inquiry prefilled (international format). */
export function buildInquiryWhatsapp(draft: InquiryDraft): string {
  return whatsappLink(buildInquiryMessage(draft));
}
