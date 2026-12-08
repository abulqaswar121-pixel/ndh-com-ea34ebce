import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  Clock3,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  ShieldCheck,
  X,
} from "lucide-react";
import { BRAND } from "@/lib/brand";
import { SITE_CONTACT } from "@/lib/site-contact";
import {
  EMPTY_INQUIRY,
  INQUIRY_EVENT,
  INQUIRY_TOPICS,
  buildInquiryMailto,
  buildInquiryWhatsapp,
  type InquiryDraft,
  type InquiryRequest,
  type InquiryTopic,
} from "@/lib/inquiry";

/**
 * The single global inquiry dialog ("Talk to Us"). Mounted once in the root
 * route; header, hero and band buttons only dispatch `ndh:inquiry`.
 *
 * The site has no server-side lead endpoint by design — a completed form is
 * handed to the official mailbox (mailto) or the official WhatsApp line, with
 * every field preserved so nothing is retyped.
 */
export function InquiryModal() {
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState<InquiryDraft>(EMPTY_INQUIRY);
  const [sent, setSent] = useState(false);
  const firstField = useRef<HTMLInputElement>(null);
  const restoreFocus = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const onOpen = (event: Event) => {
      const detail = (event as CustomEvent<InquiryRequest>).detail;
      const topic = detail?.topic;
      if (topic) setDraft((prev) => ({ ...prev, topic }));
      setSent(false);
      restoreFocus.current = document.activeElement as HTMLElement | null;
      setOpen(true);
    };
    window.addEventListener(INQUIRY_EVENT, onOpen);
    return () => window.removeEventListener(INQUIRY_EVENT, onOpen);
  }, []);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    const focusTimer = window.setTimeout(() => firstField.current?.focus(), 60);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
      window.clearTimeout(focusTimer);
    };
  }, [open]);

  useEffect(() => {
    if (open) return;
    restoreFocus.current?.focus?.();
    restoreFocus.current = null;
  }, [open]);

  if (!open) return null;

  const field = (key: keyof InquiryDraft) => ({
    value: draft[key],
    onChange: (event: { target: { value: string } }) =>
      setDraft((prev) => ({ ...prev, [key]: event.target.value })),
  });

  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSent(true);
    window.location.href = buildInquiryMailto(draft);
  };

  return (
    <div className="ndh-inq" onClick={() => setOpen(false)}>
      <div
        className="ndh-inq-panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="ndh-inq-title"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="ndh-inq-head">
          <div>
            <p className="ndh-inq-eyebrow">Global inquiry</p>
            <h2 id="ndh-inq-title">Talk to NDH</h2>
            <p className="ndh-inq-lead">
              Tell us what you need and the right team — engineering, academy, or partnerships —
              replies directly.
            </p>
          </div>
          <button
            type="button"
            className="ndh-inq-close"
            onClick={() => setOpen(false)}
            aria-label="Close inquiry form"
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        <form className="ndh-inq-form" onSubmit={submit}>
          <div className="ndh-inq-row">
            <label className="ndh-inq-field">
              <span>Name</span>
              <input
                ref={firstField}
                type="text"
                name="name"
                autoComplete="name"
                required
                placeholder="Your full name"
                {...field("name")}
              />
            </label>
            <label className="ndh-inq-field">
              <span>Work email</span>
              <input
                type="email"
                name="email"
                autoComplete="email"
                required
                placeholder="you@company.com"
                {...field("email")}
              />
            </label>
          </div>

          <div className="ndh-inq-row">
            <label className="ndh-inq-field">
              <span>Country / region</span>
              <input
                type="text"
                name="country"
                autoComplete="country-name"
                required
                placeholder="Nigeria, UAE, United Kingdom…"
                {...field("country")}
              />
            </label>
            <label className="ndh-inq-field">
              <span>Topic</span>
              <select
                name="topic"
                value={draft.topic}
                onChange={(event) =>
                  setDraft((prev) => ({ ...prev, topic: event.target.value as InquiryTopic }))
                }
              >
                {INQUIRY_TOPICS.map((topic) => (
                  <option key={topic} value={topic}>
                    {topic}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <label className="ndh-inq-field">
            <span>Message</span>
            <textarea
              name="message"
              rows={4}
              required
              placeholder="A short brief: what you want to build, launch, or train your team on."
              {...field("message")}
            />
          </label>

          <div className="ndh-inq-submit-row">
            <button type="submit" className="ndh-inq-submit">
              <Send size={16} aria-hidden="true" /> Send inquiry
            </button>
            <a
              className="ndh-inq-wa"
              href={buildInquiryWhatsapp(draft)}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle size={16} aria-hidden="true" /> Chat on WhatsApp
            </a>
          </div>

          <p className="ndh-inq-note" aria-live="polite">
            {sent ? (
              <>
                Opening your email app with the details filled in. Nothing opened?{" "}
                <a href={buildInquiryMailto(draft)}>Send it directly</a>.
              </>
            ) : (
              <>
                Sends to <strong>{BRAND.email}</strong> — or use WhatsApp for an immediate reply
                during working hours.
              </>
            )}
          </p>
        </form>

        <div className="ndh-inq-contact">
          <a href={`mailto:${BRAND.email}`}>
            <Mail size={15} aria-hidden="true" /> {BRAND.email}
          </a>
          <a href={`tel:${SITE_CONTACT.telephone}`}>
            <Phone size={15} aria-hidden="true" /> <span dir="ltr">{SITE_CONTACT.phone}</span>
          </a>
          <a href={SITE_CONTACT.whatsapp} target="_blank" rel="noopener noreferrer">
            <MessageCircle size={15} aria-hidden="true" /> WhatsApp {SITE_CONTACT.phone}
          </a>
          <span>
            <MapPin size={15} aria-hidden="true" /> {SITE_CONTACT.address}
          </span>
        </div>

        <p className="ndh-inq-foot">
          <span>
            <Clock3 size={14} aria-hidden="true" /> Replies within one business day
          </span>
          <span>
            <ShieldCheck size={14} aria-hidden="true" /> Details stay private
          </span>
          <a href="/businesses">
            Browse platforms <ArrowRight size={13} aria-hidden="true" />
          </a>
        </p>
      </div>
    </div>
  );
}
