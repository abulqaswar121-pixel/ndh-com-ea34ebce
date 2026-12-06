import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Layers, Rocket } from "lucide-react";
import { FamilyPage } from "@/components/ecosystem/FamilyPage";
import { BusinessCard } from "@/components/ecosystem/BusinessCard";
import {
  ECOSYSTEM_CATEGORIES,
  SUBSIDIARIES,
  LIVE_SUBSIDIARY_COUNT,
  COMING_SUBSIDIARY_COUNT,
  type CategoryId,
} from "@/lib/ecosystem";
import { BRAND } from "@/lib/brand";
import cover from "@/assets/covers/hero-1280.webp";
import coverSmall from "@/assets/covers/hero-640.webp";

const title = "Our Businesses | NAJEEB DIGITAL HUB (NDH)";
const description =
  "All twelve NDH businesses grouped by category: Academy, Agency, ShopOS, SchoolOS, and FarmFund are open now, with seven more coming soon.";

export const Route = createFileRoute("/businesses/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${BRAND.url}/businesses` },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: `${BRAND.url}/businesses` }],
  }),
  component: Businesses,
});

const TABS = [
  { id: "all", label: "All", count: SUBSIDIARIES.length },
  { id: "live", label: "Open now", count: LIVE_SUBSIDIARY_COUNT },
  { id: "coming", label: "Coming soon", count: COMING_SUBSIDIARY_COUNT },
] as const;

function Businesses() {
  const [tab, setTab] = useState<(typeof TABS)[number]["id"]>("all");
  const [category, setCategory] = useState<CategoryId | "all">("all");

  const statusList = SUBSIDIARIES.filter((s) =>
    tab === "all" ? true : tab === "coming" ? s.state === "coming" : s.state === "live",
  );
  const list =
    category === "all"
      ? statusList
      : statusList.filter((s) => s.categories.includes(category));

  const grouped = ECOSYSTEM_CATEGORIES.map((cat) => ({
    category: cat,
    items: statusList.filter((s) => s.categories.includes(cat.id)),
  })).filter((group) => group.items.length > 0);

  return (
    <FamilyPage>
      <section className="nx-cover ndh-cover">
        <img
          src={cover}
          srcSet={`${coverSmall} 640w, ${cover} 1280w`}
          sizes="100vw"
          alt=""
          width={1600}
          height={912}
          loading="eager"
          fetchPriority="high"
          decoding="sync"
        />
        <div className="nx-cover-shade" aria-hidden="true" />
        <div className="nx-wrap nx-cover-inner">
          <p className="nx-kicker">The NDH directory</p>
          <h1>Our businesses</h1>
          <p>
            Twelve businesses across four groups. Open a live platform today, or read about what we
            are building next.
          </p>
          <div className="ndh-cover-stats">
            <span>
              <Rocket size={15} aria-hidden="true" /> {LIVE_SUBSIDIARY_COUNT} open now
            </span>
            <span>
              <Layers size={15} aria-hidden="true" /> {COMING_SUBSIDIARY_COUNT} coming soon
            </span>
          </div>
        </div>
      </section>

      <section className="nx-section ndh-porcelain">
        <div className="nx-wrap">
          <div className="ndh-filter-bar">
            <div className="ndh-tabs" role="group" aria-label="Filter businesses by status">
              {TABS.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  aria-pressed={tab === t.id}
                  className={tab === t.id ? "is-active" : undefined}
                  onClick={() => setTab(t.id)}
                >
                  {t.label}
                  <span>{t.count}</span>
                </button>
              ))}
            </div>

            <div className="ndh-cat-pills" role="group" aria-label="Filter businesses by category">
              <button
                type="button"
                aria-pressed={category === "all"}
                className={category === "all" ? "is-active" : undefined}
                onClick={() => setCategory("all")}
              >
                All groups
                <span>{statusList.length}</span>
              </button>
              {ECOSYSTEM_CATEGORIES.map((cat) => {
                const Icon = cat.icon;
                const count = statusList.filter((s) => s.categories.includes(cat.id)).length;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    aria-pressed={category === cat.id}
                    className={category === cat.id ? "is-active" : undefined}
                    onClick={() => setCategory(cat.id)}
                  >
                    <Icon size={14} aria-hidden="true" />
                    {cat.label}
                    <span>{count}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {category === "all" ? (
            <div className="ndh-cat-groups">
              {grouped.map(({ category: cat, items }) => {
                const Icon = cat.icon;
                return (
                  <section key={cat.id} className="ndh-cat-group" aria-labelledby={`cat-${cat.id}`}>
                    <div className="ndh-cat-head">
                      <span className="ndh-cat-icon" aria-hidden="true">
                        <Icon size={18} />
                      </span>
                      <div>
                        <h2 id={`cat-${cat.id}`}>{cat.label}</h2>
                        <p>{cat.blurb}</p>
                      </div>
                    </div>
                    <div className="ndh-grid">
                      {items.map((s) => (
                        <BusinessCard key={s.id} s={s} compact={s.state === "coming"} />
                      ))}
                    </div>
                  </section>
                );
              })}
            </div>
          ) : list.length > 0 ? (
            <div className="ndh-grid">
              {list.map((s) => (
                <BusinessCard key={s.id} s={s} compact={s.state === "coming"} />
              ))}
            </div>
          ) : (
            <p className="ndh-empty-filter">
              No businesses in this group match that filter right now.{" "}
              <button
                type="button"
                className="ndh-inline-reset"
                onClick={() => {
                  setTab("all");
                  setCategory("all");
                }}
              >
                Show all businesses
              </button>
            </p>
          )}
        </div>
      </section>
    </FamilyPage>
  );
}
