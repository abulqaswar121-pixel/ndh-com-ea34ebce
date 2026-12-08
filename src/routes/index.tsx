import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Check, Sparkles } from "lucide-react";
import { FamilyPage } from "@/components/ecosystem/FamilyPage";
import { BusinessTicker } from "@/components/ecosystem/BusinessTicker";
import { BUSINESS_PROFILES } from "@/lib/business-profiles";
import { SITE_CONTACT } from "@/lib/site-contact";
import { BRAND } from "@/lib/brand";
import { getSubsidiary, LIVE_SUBSIDIARY_COUNT } from "@/lib/ecosystem";
import { openInquiry } from "@/lib/inquiry";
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
  type PlatformGroupId,
} from "@/lib/home-institutional";
import { NEWS_POSTS, formatNewsDate } from "@/lib/news";
import heroImg from "@/assets/covers/hero-gateway-1280.webp";
import heroImgLarge from "@/assets/covers/hero-gateway-1600.webp";
import heroImgMedium from "@/assets/covers/hero-gateway-768.webp";
import heroImgSmall from "@/assets/covers/hero-gateway-640.webp";

const title = "NDH | Technology Venture Studio & Software Holding Company";
const description =
  "NDH builds and operates business software suites, practical AI tools, and tech academies while providing custom digital engineering for companies in Nigeria and worldwide.";

const shareImage = "https://ndhnet.com/og-image.jpg";
const shareAlt =
  "NDH — technology venture studio and software holding company. Five live platforms: Agency, Academy, ShopOS, SchoolOS and FarmFund.";

const organizationId = `${BRAND.url}/#organization`;
const websiteId = `${BRAND.url}/#website`;

/** Organization + WebSite + FAQPage, emitted once per page as a single graph. */
const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": organizationId,
      name: "NAJEEB DIGITAL HUB (NDH)",
      legalName: BRAND.legalName,
      alternateName: BRAND.shortName,
      url: `${BRAND.url}/`,
      description,
      email: BRAND.email,
      telephone: SITE_CONTACT.telephone,
      foundingDate: String(BRAND.founded),
      address: {
        "@type": "PostalAddress",
        streetAddress: "Marmaron Nufawa Western Bye Pass",
        addressLocality: "Sokoto",
        addressRegion: "Sokoto",
        addressCountry: "NG",
      },
      contactPoint: [
        {
          "@type": "ContactPoint",
          contactType: "sales",
          email: BRAND.email,
          telephone: SITE_CONTACT.telephone,
          availableLanguage: ["en", "ar", "fr", "es", "zh"],
          areaServed: "Worldwide",
        },
      ],
      sameAs: [SITE_CONTACT.facebook, SITE_CONTACT.instagram],
      subOrganization: LIVE_PLATFORM_ORDER.map((id) => {
        const subsidiary = getSubsidiary(id);
        return {
          "@type": "Organization",
          "@id": `${subsidiary.href}/#organization`,
          name: BUSINESS_PROFILES[id].name,
          url: subsidiary.href,
          description: PLATFORM_COPY[id].blurb,
        };
      }),
    },
    {
      "@type": "WebSite",
      "@id": websiteId,
      url: `${BRAND.url}/`,
      name: "NAJEEB DIGITAL HUB (NDH)",
      description,
      publisher: { "@id": organizationId },
      inLanguage: ["en", "ar", "fr", "es", "zh"],
    },
    {
      "@type": "FAQPage",
      "@id": `${BRAND.url}/#faq`,
      url: `${BRAND.url}/`,
      isPartOf: { "@id": websiteId },
      mainEntity: HOME_FAQ.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: { "@type": "Answer", text: item.a },
      })),
    },
  ],
};

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { property: "og:site_name", content: "NAJEEB DIGITAL HUB (NDH)" },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${BRAND.url}/` },
      { property: "og:locale", content: "en_NG" },
      { property: "og:image", content: shareImage },
      { property: "og:image:type", content: "image/jpeg" },
      { property: "og:image:alt", content: shareAlt },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: shareImage },
      { name: "twitter:image:alt", content: shareAlt },
    ],
    links: [
      { rel: "canonical", href: `${BRAND.url}/` },
      {
        rel: "preload",
        as: "image",
        href: heroImg,
        imageSrcSet: `${heroImgSmall} 640w, ${heroImgMedium} 768w, ${heroImg} 1280w, ${heroImgLarge} 1600w`,
        imageSizes: "100vw",
        fetchPriority: "high",
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(structuredData),
      },
    ],
  }),
  component: Home,
});

function Home() {
  const [group, setGroup] = useState<PlatformGroupId>("all");

  const platforms = LIVE_PLATFORM_ORDER.filter(
    (id) => group === "all" || PLATFORM_COPY[id].group === group,
  ).map((id) => getSubsidiary(id));

  const latest = [...NEWS_POSTS]
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))
    .slice(0, 3);

  return (
    <FamilyPage>
      {/* ---------------------------------------------------------------- HERO */}
      <section className="nx-hero ndh-hero">
        <img
          className="nx-hero-bg"
          src={heroImg}
          srcSet={`${heroImgSmall} 640w, ${heroImgMedium} 768w, ${heroImg} 1280w, ${heroImgLarge} 1600w`}
          sizes="100vw"
          alt=""
          width={1600}
          height={900}
          loading="eager"
          fetchPriority="high"
          decoding="sync"
        />
        <div className="nx-hero-shade" aria-hidden="true" />
        <div className="nx-wrap nx-hero-inner">
          <p className="nx-kicker">
            <Sparkles size={14} aria-hidden="true" />{" "}
            <span className="notranslate" translate="no">
              NDH
            </span>{" "}
            · Technology Venture Studio &amp; Software Holding Company
          </p>
          <h1>
            Software, Digital Engineering, and <span>Practical AI</span> Built for Growing
            Businesses.
          </h1>
          <p className="nx-hero-lead">
            We build and operate business software suites, AI tools, and practical tech academies
            while delivering custom web engineering for organizations in Nigeria and worldwide.
          </p>
          <div className="nx-hero-actions">
            <a href="#platforms" className="nx-btn nx-btn-primary">
              Explore Platforms <ArrowRight size={17} aria-hidden="true" />
            </a>
            <button
              type="button"
              className="nx-btn nx-btn-glass"
              onClick={() => openInquiry("hero")}
            >
              Talk to Us <ArrowUpRight size={16} aria-hidden="true" />
            </button>
          </div>
          <div className="ndh-hero-metrics">
            {HERO_METRICS.map(({ value, label, sub, icon: Icon, wide }) => (
              <div className="ndh-metric" key={label}>
                <span className="ndh-metric-icon" aria-hidden="true">
                  <Icon size={16} />
                </span>
                <p className={wide ? "ndh-metric-num is-wide" : "ndh-metric-num"}>{value}</p>
                <p className="ndh-metric-title">{label}</p>
                <p className="ndh-metric-sub">{sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------ TICKER */}
      <BusinessTicker />

      {/* ------------------------------------------------------- LIVE PLATFORMS */}
      {/* Legacy deep links (about, blog) still point at /#businesses. */}
      <span id="businesses" className="ndh-anchor" aria-hidden="true" />
      <section className="nx-section ndh-porcelain ndh-platforms" id="platforms">
        <div className="nx-wrap">
          <div className="ndh-head">
            <div>
              <p className="nx-eyebrow">Live platforms</p>
              <h2>Production software you can use today</h2>
              <p className="ndh-head-lead">
                {LIVE_SUBSIDIARY_COUNT} platforms are live and open on their own subdomains —
                business software, tech academy, agency engineering, and agricultural investment.
              </p>
            </div>
            <Link to="/businesses" className="ndh-head-link">
              Full portfolio <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>

          <div className="ndh-tabs" role="group" aria-label="Filter live platforms">
            {PLATFORM_GROUPS.map((tab) => {
              const isActive = tab.id === group;
              const total = LIVE_PLATFORM_ORDER.filter(
                (id) => tab.id === "all" || PLATFORM_COPY[id].group === tab.id,
              ).length;
              return (
                <button
                  key={tab.id}
                  type="button"
                  className={isActive ? "ndh-tab is-active" : "ndh-tab"}
                  aria-pressed={isActive}
                  onClick={() => setGroup(tab.id)}
                >
                  {tab.label}
                  <b>{total}</b>
                </button>
              );
            })}
          </div>

          <div className="ndh-plat-grid">
            {platforms.map((s) => {
              const copy = PLATFORM_COPY[s.id as keyof typeof PLATFORM_COPY];
              const profile = BUSINESS_PROFILES[s.id];
              const Icon = s.icon;
              return (
                <article className="ndh-plat-card" key={s.id}>
                  <div className="ndh-plat-top">
                    <span className={`ndh-plat-icon tone-${s.accent}`} aria-hidden="true">
                      <Icon size={18} />
                    </span>
                    <span className="ndh-plat-tag">{copy.tag}</span>
                    <span className="ndh-plat-live">
                      <span className="ndh-badge-dot" aria-hidden="true" /> Live
                    </span>
                  </div>
                  <h3 className="ndh-plat-name notranslate" translate="no">
                    {profile.name}
                  </h3>
                  <p className="ndh-plat-blurb">{copy.blurb}</p>
                  <div className="ndh-plat-actions">
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ndh-btn ndh-btn-launch"
                    >
                      Open Platform <ArrowUpRight size={15} aria-hidden="true" />
                    </a>
                    <Link to="/businesses/$id" params={{ id: s.id }} className="ndh-plat-overview">
                      Overview <ArrowRight size={14} aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* --------------------------------------------------------------- ROADMAP */}
      <section className="nx-section ndh-ink ndh-roadmap">
        <div className="nx-wrap">
          <div className="ndh-head is-dark">
            <div>
              <p className="nx-eyebrow">Roadmap</p>
              <h2>Coming soon from the NDH studio</h2>
              <p className="ndh-head-lead">
                Eight products are in development. Each opens under its own{" "}
                <span className="notranslate" translate="no">
                  ndhnet.com
                </span>{" "}
                subdomain, announced first in our newsroom.
              </p>
            </div>
          </div>
          <ul className="ndh-pipe">
            <li className="ndh-pipe-row">
              <span className="ndh-pipe-pill">{ROADMAP_BADGE}</span>
              <span className="ndh-pipe-name notranslate" translate="no">
                NDH AI
              </span>
              <span className="ndh-pipe-desc">
                In-house AI utilities and Naira-accessible Pro tool upgrades.
              </span>
            </li>
            {ROADMAP_ORDER.map((id) => (
              <li key={id}>
                <Link to="/businesses/$id" params={{ id }} className="ndh-pipe-row is-link">
                  <span className="ndh-pipe-pill">{ROADMAP_BADGE}</span>
                  <span className="ndh-pipe-name notranslate" translate="no">
                    {BUSINESS_PROFILES[id].name}
                  </span>
                  <span className="ndh-pipe-desc">{ROADMAP_COPY[id]}</span>
                  <ArrowRight className="ndh-pipe-go" size={14} aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* -------------------------------------------------- TRUST & SECURITY */}
      <section className="nx-section ndh-porcelain ndh-trust-section">
        <div className="nx-wrap">
          <p className="nx-eyebrow">Trust &amp; security</p>
          <h2 className="ndh-h2">Built to institutional standards</h2>
          <div className="ndh-trust">
            {TRUST_PILLARS.map(({ icon: Icon, title: heading, body }) => (
              <div className="ndh-trust-item" key={heading}>
                <span className="ndh-trust-icon">
                  <Icon size={20} aria-hidden="true" />
                </span>
                <h3>{heading}</h3>
                <p>{body}</p>
              </div>
            ))}
          </div>

          <div className="ndh-faq">
            <div className="ndh-faq-head">
              <p className="nx-eyebrow">Questions we hear</p>
              <h3 className="ndh-faq-title">Working with NDH, worldwide</h3>
            </div>
            <div className="ndh-faq-list">
              {HOME_FAQ.map((item) => (
                <details className="ndh-faq-item" key={item.q}>
                  <summary>
                    <span>{item.q}</span>
                    <Check size={15} aria-hidden="true" />
                  </summary>
                  <p>{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* -------------------------------------------------------------- NEWSROOM */}
      <section className="nx-section ndh-white">
        <div className="nx-wrap">
          <div className="ndh-head">
            <div>
              <p className="nx-eyebrow">Newsroom</p>
              <h2>Official announcements</h2>
              <p className="ndh-head-lead">
                Product releases, platform updates and company notices — published by the NDH team.
              </p>
            </div>
            <Link to="/news" className="ndh-head-link">
              All news <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>
          <div className="ndh-news-grid">
            {latest.map((post) => (
              <Link
                key={post.slug}
                to="/news/$slug"
                params={{ slug: post.slug }}
                className="ndh-news-card"
              >
                <span className="ndh-news-meta">
                  <span className="ndh-news-badge">{post.badge}</span>
                  <time dateTime={post.publishedAt}>{formatNewsDate(post.publishedAt)}</time>
                </span>
                <h3>{post.title}</h3>
                <p>{post.excerpt}</p>
                <span className="ndh-news-more">
                  Read announcement <ArrowRight size={14} aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------- CONTACT */}
      <section className="ndh-band">
        <div className="nx-wrap ndh-band-inner">
          <div>
            <h2>Building something that needs a real partner?</h2>
            <p>
              Tell us the outcome you need — software, engineering, training, or investment. We will
              point you to the right NDH team.
            </p>
          </div>
          <div className="ndh-band-actions">
            <button
              type="button"
              className="ndh-btn ndh-btn-light"
              onClick={() => openInquiry("band")}
            >
              Talk to Us <ArrowUpRight size={16} aria-hidden="true" />
            </button>
            <a href={`mailto:${BRAND.email}`} className="ndh-band-mail">
              {BRAND.email}
            </a>
          </div>
        </div>
      </section>
    </FamilyPage>
  );
}
