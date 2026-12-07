/*
 * ══════════════════════════════════════════════════════════════════════
 * AN AI WORKFORCE OFFER PAGE IN THE CHATGPT-BUILT DESIGN.
 * Byte-identical in both repos. Renders /care/ai-workforce (and its
 * paid twin /care/ai-workforce/lp) and /practices/ai-workforce.
 *
 * 🔴 Founder, 7 Dec 2026: "Use this new design" for the AI Workforce
 * offer, keeping its copy. Every word on these pages comes from the
 * page's own file (care|practices/ai-workforce/AiWorkforcePage.tsx),
 * where the founder's floor items and their notes still live. This file
 * decides layout only, and adds nothing but short structural labels
 * (eyebrows), listed in LABELS below so they are easy to audit.
 *
 * ⚠️ The paid variant changes ways off the page and attribution only:
 * no nav, logo to #top, minimal footer, its own booking `source`. Never
 * copy, claims or layout (see the note in the care page file).
 * ══════════════════════════════════════════════════════════════════════
 */

import type { ReactNode } from "react";
import type { Desk } from "@/components/desk/BookingEmbed";
import GptBooking from "@/components/gpt/GptBooking";
import {
  Faq,
  GptFooter,
  GptHeader,
  GptSticky,
  HeroRating,
  Icon,
  SectionHead,
  Testimonials,
  type NavLink,
  type Testimonial,
} from "@/components/gpt/Gpt";

/** The only words this view adds: structural eyebrows. */
const LABELS = {
  preview: "Your AI Workforce",
  why: "Why Novada",
  features: "What it does",
  stats: "The evidence",
  talk: "Getting started",
  oversight: "Human oversight",
  agents: "The agents",
  integrations: "Integrations",
  book: "Free 30-minute discovery call",
};

const ROLE_ICONS = ["calendar", "shield", "people", "phone", "chart", "doc", "chat", "building"];
const CARD_ICONS = ["bolt", "check", "link"];

export type AiOffer = {
  ads: boolean;
  hero: { audience: string; h1a: string; h1b: string; lead: ReactNode; secondary: NavLink; rating: string; note: string };
  previewTitle: string;
  previewIntro: string;
  /** The hero card's closing line (tick). */
  previewOutcome: { t: string; p?: string };
  providers: { line: string; logos: { name: string; file: string }[] };
  why: { title: string; items: { h: string; b: string }[] };
  featuresTitle: string;
  features: { h: string; bullets: string[]; link: NavLink; foot?: string }[];
  stats: { title: string; items: { n: string; b: string }[] };
  testimonials: { title: ReactNode; items: Testimonial[] };
  talk: { title: string; sub: string; items: { h: string; b: string }[]; cta: string };
  oversight: { title: string; columns: { h: string; items: string[] }[]; note: string };
  agents: {
    title: string;
    sub: string;
    items: { role: string; stages?: string; span: string; lead: string; does: string[]; limit?: string }[];
    /** The "one Control Centre" card, where the page has one. */
    centre?: { h: string; p: string; link: NavLink };
  };
  integrations: { title: string; sub: string; items: { name: string; file: string }[] };
  faq: { q: string; a: string }[];
  book: { title: string; sub: string; listLabel: string; list: string[]; note: string; desk: Desk; source: string; widgetTitle: string };
  sticky: string;
  cta: { label: string; short: string };
  solutions: NavLink[];
  footer: { copy: ReactNode; cols: { title: string; links: NavLink[] }[]; tagline: string };
  email: string;
};

export default function AiOfferView({ o }: { o: AiOffer }) {
  const nav: NavLink[] = [
    { label: "AI agents", href: "#employees" },
    { label: "Integrations", href: "#integrations" },
    { label: "About", href: "/why-novada" },
    { label: "FAQ", href: "#faq" },
  ];
  return (
    <div className="gpt-site ai-site">
      <a className="skip" href="#main">
        Skip to content
      </a>
      <GptHeader
        sub="AI Workforce"
        logoHref={o.ads ? "#top" : "/ai-workforce"}
        solutions={{ caption: "Choose your solution", links: o.solutions }}
        nav={nav}
        cta={{ label: o.cta.label, short: o.cta.short, href: "#book" }}
        showNav={!o.ads}
      />
      <main id="main">
        {/* ── HERO ── */}
        <div className="hero-wrap">
          <section className="hero container" aria-labelledby="hero-title">
            <div className="hero-copy">
              <p className="audience">{o.hero.audience}</p>
              <h1 id="hero-title">
                {o.hero.h1a} <span>{o.hero.h1b}</span>
              </h1>
              <p className="lead">{o.hero.lead}</p>
              <div className="hero-actions">
                <a className="btn review-link" id="hero-cta" href="#book" data-placement="hero">
                  {o.cta.label}
                </a>
                <a className="text-link" href={o.hero.secondary.href}>
                  {o.hero.secondary.label}
                </a>
              </div>
              <HeroRating label={o.hero.rating} />
              <p className="cta-note">{o.hero.note}</p>
            </div>
            <aside className="service-preview agents-preview" aria-label={o.agents.title}>
              <p className="preview-kicker">{LABELS.preview}</p>
              <h2>{o.previewTitle}</h2>
              <p className="preview-intro">{o.previewIntro}</p>
              <div className="pool-route">
                {o.agents.items.map((a, i) => (
                  <div className="pool-row" key={a.role}>
                    <Icon name={ROLE_ICONS[i % ROLE_ICONS.length]} />
                    <div>
                      <strong>{a.role}</strong>
                      <small>{a.span}</small>
                    </div>
                  </div>
                ))}
              </div>
              <div className="pool-outcome">
                <Icon name="check" />
                <p>
                  <strong>{o.previewOutcome.t}</strong>
                  {o.previewOutcome.p}
                </p>
              </div>
            </aside>
          </section>
        </div>

        <div className="keyline">
          <div className="container">
            {o.why.items.map((w) => (
              <div className="keypoint" key={w.h}>
                <Icon name="check" />
                {w.h}
              </div>
            ))}
          </div>
        </div>

        {/* ── CLIENT STRIP ── */}
        <section className="client-strip" aria-label={o.providers.line}>
          <div className="container">
            <p>{o.providers.line}</p>
            <div className="client-logos">
              {o.providers.logos.map((p) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img key={p.name} src={`/clients/${p.file}`} alt={p.name} className={`client-logo client-logo--${p.file.split(".")[0]}`} />
              ))}
            </div>
          </div>
        </section>

        {/* ── WHY ── */}
        <section className="section">
          <div className="container">
            <SectionHead eyebrow={LABELS.why} title={o.why.title} />
            <div className="editorial-grid">
              {o.why.items.map((w) => (
                <article className="editorial-item" key={w.h}>
                  <h3>{w.h}</h3>
                  <p>{w.b}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ── WHAT IT DOES ── */}
        <section className="section services section--white">
          <div className="container">
            <SectionHead eyebrow={LABELS.features} title={o.featuresTitle} />
            <div className="service-grid">
              {o.features.map((f, i) => (
                <article className="service-card" key={f.h}>
                  <div className="service-icon">
                    <Icon name={CARD_ICONS[i % CARD_ICONS.length]} />
                  </div>
                  <h3>{f.h}</h3>
                  <ul>
                    {f.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                  {f.foot ? <p className="ownership">{f.foot}</p> : null}
                  <a className="text-link card-cta" href={f.link.href}>
                    {f.link.label}
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ── THE EVIDENCE (dark band) ──
            🔴 Published findings, NOT Novada results. Sources are kept in
            the page file's SECTOR data. Never swap in a Novada number. */}
        <section className="section control">
          <div className="container control-inner">
            <SectionHead eyebrow={LABELS.stats} title={o.stats.title} />
            <div className="stat-grid">
              {o.stats.items.map((s) => (
                <div className="stat" key={s.n + s.b}>
                  <p className="stat-n">{s.n}</p>
                  <p className="stat-b">{s.b}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <Testimonials title={o.testimonials.title} items={o.testimonials.items} ratingLabel={o.hero.rating} />

        {/* ── LET US TALK ── */}
        <section className="section section--white">
          <div className="container">
            <div className="split-intro">
              <SectionHead eyebrow={LABELS.talk} title={o.talk.title} sub={o.talk.sub} />
              <div className="body-intro talk-cta">
                <a className="btn" href="#book">
                  {o.talk.cta}
                </a>
              </div>
            </div>
            <div className="editorial-grid">
              {o.talk.items.map((t) => (
                <article className="editorial-item" key={t.h}>
                  <h3>{t.h}</h3>
                  <p>{t.b}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ── HUMAN OVERSIGHT ──
            🔴 Floor item 10. Three columns in this order; the third,
            "Decisions that stay with people", is the one the reader
            finishes on. Never shorten, reorder or drop an item. */}
        <section className="section services section--soft oversight">
          <div className="container">
            <SectionHead eyebrow={LABELS.oversight} title={o.oversight.title} />
            <div className="service-grid">
              {o.oversight.columns.map((c, i) => (
                <article className={`service-card${i === o.oversight.columns.length - 1 ? " service-card--people" : ""}`} key={c.h}>
                  <div className="service-icon">
                    <Icon name={["bolt", "check", "people"][i] ?? "check"} />
                  </div>
                  <h3>{c.h}</h3>
                  <ul>
                    {c.items.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
            <p className="oversight-note">{o.oversight.note}</p>
          </div>
        </section>

        {/* ── THE AGENTS ── */}
        <section className="section section--mint" id="employees">
          <div className="container">
            <SectionHead eyebrow={LABELS.agents} title={o.agents.title} sub={o.agents.sub} />
            <div className="service-grid agent-grid">
              {o.agents.items.map((a, i) => (
                <article className="service-card agent-card" key={a.role}>
                  <div className="agent-top">
                    <div className="service-icon">
                      <Icon name={ROLE_ICONS[i % ROLE_ICONS.length]} />
                    </div>
                    {a.stages ? <span className="agent-stages">{a.stages}</span> : null}
                  </div>
                  <p className="agent-role">{a.role}</p>
                  <h3>{a.lead}</h3>
                  <p className="agent-span">{a.span}</p>
                  <ul>
                    {a.does.map((d) => (
                      <li key={d}>{d}</li>
                    ))}
                  </ul>
                  {a.limit ? <p className="ownership">{a.limit}</p> : null}
                </article>
              ))}
              {o.agents.centre ? (
                <article className="service-card agent-centre">
                  <div className="service-icon">
                    <Icon name="chart" />
                  </div>
                  <h3>{o.agents.centre.h}</h3>
                  <p>{o.agents.centre.p}</p>
                  <a className="text-link" href={o.agents.centre.link.href}>
                    {o.agents.centre.link.label}
                  </a>
                </article>
              ) : null}
            </div>
          </div>
        </section>

        {/* ── INTEGRATIONS ── */}
        <section className="section section--soft" id="integrations">
          <div className="container">
            <SectionHead eyebrow={LABELS.integrations} title={o.integrations.title} sub={o.integrations.sub} />
            <div className="logo-grid">
              {o.integrations.items.map((p) => (
                <div className="logo-tile" key={p.name}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={`/integrations/${p.file}`} alt={p.name} />
                </div>
              ))}
            </div>
          </div>
        </section>

        <Faq title="Frequently asked questions" items={o.faq} email={o.email} />

        {/* ── BOOK ── */}
        <section className="section closing" id="book" aria-labelledby="closing-title">
          <div className="container closing-wrap">
            <div>
              <div className="eyebrow">{o.book.listLabel}</div>
              <h2 id="closing-title">{o.book.title}</h2>
              <p>{o.book.sub}</p>
              <ul className="agenda">
                {o.book.list.map((t) => (
                  <li key={t}>
                    <Icon name="check" />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
            <div className="booking-card" id="review">
              <div className="eyebrow">{LABELS.book}</div>
              <GptBooking desk={o.book.desk} source={o.book.source} title={o.book.widgetTitle} />
              <p className="booking-note">{o.book.note}</p>
            </div>
          </div>
        </section>
      </main>
      <GptFooter copy={o.footer.copy} cols={o.footer.cols} tagline={o.footer.tagline} email={o.email} minimal={o.ads} />
      <GptSticky label={o.sticky} href="#book" />
    </div>
  );
}
