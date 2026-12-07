/*
 * ══════════════════════════════════════════════════════════════════════
 * /ai-workforce, THE AI WORKFORCE HOME, IN THE CHATGPT-BUILT DESIGN.
 * Byte-identical in both repos; every word comes from src/app/HomePage.tsx.
 *
 * ⚠️ NO CALENDAR HERE, still: this page puts a visitor in front of the
 * right offer page, where the booking is and can be attributed. #book is
 * a chooser. (See the note in HomePage.tsx.)
 * ══════════════════════════════════════════════════════════════════════
 */

import type { ReactNode } from "react";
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
const LABELS = { preview: "The Novada AI Workforce", offers: "Two offers", why: "Why Novada", how: "How it works", stats: "The evidence", book: "Choose your offer" };

export type AiHome = {
  hero: { audience: string; h1a: string; h1b: string; lead: string; rating: string };
  offers: { eyebrow: string; name: string; lead: string; points: string[]; href: string; cta: string }[];
  offersHead: { title: string; sub: string; previewTitle: string; previewIntro: string; outcome: string };
  providersLine: string;
  providers: { name: string; file: string }[];
  why: { title: string; items: { h: string; b: string }[] };
  how: { title: string; bullets: string[]; foot: string; link: NavLink };
  stats: { title: string; items: { n: string; b: string }[] };
  testimonials: { title: ReactNode; items: Testimonial[] };
  faq: { q: string; a: string }[];
  book: { title: string; sub: string };
  solutions: NavLink[];
  footer: { copy: ReactNode; cols: { title: string; links: NavLink[] }[]; tagline: string };
  email: string;
};

export default function AiHomeView({ h }: { h: AiHome }) {
  return (
    <div className="gpt-site ai-site">
      <a className="skip" href="#main">
        Skip to content
      </a>
      <GptHeader
        sub="AI Workforce"
        logoHref="/ai-workforce"
        solutions={{ caption: "Choose your solution", links: h.solutions }}
        nav={[
          { label: "How it works", href: "#how" },
          { label: "About", href: "/why-novada" },
          { label: "FAQ", href: "#faq" },
        ]}
        cta={{ label: "See the offers", short: "The offers", href: "#offers" }}
      />
      <main id="main">
        <div className="hero-wrap">
          <section className="hero container" aria-labelledby="hero-title">
            <div className="hero-copy">
              <p className="audience">{h.hero.audience}</p>
              <h1 id="hero-title">
                {h.hero.h1a} <span>{h.hero.h1b}</span>
              </h1>
              <p className="lead">{h.hero.lead}</p>
              <div className="hero-actions">
                <a className="btn review-link" id="hero-cta" href="#offers" data-placement="hero">
                  See the offers
                </a>
                <a className="text-link" href="#how">
                  How it works
                </a>
              </div>
              <HeroRating label={h.hero.rating} />
            </div>
            <aside className="service-preview" aria-label={h.offersHead.title}>
              <p className="preview-kicker">{LABELS.preview}</p>
              <h2>{h.offersHead.previewTitle}</h2>
              <p className="preview-intro">{h.offersHead.previewIntro}</p>
              <div className="pool-route">
                {h.offers.map((o, i) => (
                  <a className="pool-row" key={o.href} href={o.href}>
                    <Icon name={i === 0 ? "heart" : "building"} />
                    <div>
                      <strong>{o.name}</strong>
                      <small>{o.lead}</small>
                    </div>
                  </a>
                ))}
              </div>
              <div className="pool-outcome">
                <Icon name="check" />
                <p>
                  <strong>{h.offersHead.outcome}</strong>
                </p>
              </div>
            </aside>
          </section>
        </div>

        <div className="keyline">
          <div className="container">
            {h.why.items.map((w) => (
              <div className="keypoint" key={w.h}>
                <Icon name="check" />
                {w.h}
              </div>
            ))}
          </div>
        </div>

        <section className="client-strip" aria-label={h.providersLine}>
          <div className="container">
            <p>{h.providersLine}</p>
            <div className="client-logos">
              {h.providers.map((p) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img key={p.name} src={`/clients/${p.file}`} alt={p.name} className={`client-logo client-logo--${p.file.split(".")[0]}`} />
              ))}
            </div>
          </div>
        </section>

        {/* ── THE TWO OFFERS ── 🔴 the whole offer set; no third card
            without the founder. */}
        <section className="section services section--white" id="offers">
          <div className="container">
            <SectionHead eyebrow={LABELS.offers} title={h.offersHead.title} sub={h.offersHead.sub} />
            <div className="door-grid">
              {h.offers.map((o, i) => (
                <article className="service-card door-card" key={o.href}>
                  <div className="service-icon">
                    <Icon name={i === 0 ? "heart" : "building"} />
                  </div>
                  <p className="door-for">{o.eyebrow}</p>
                  <h3>{o.name}</h3>
                  <p>{o.lead}</p>
                  <ul>
                    {o.points.map((pt) => (
                      <li key={pt}>{pt}</li>
                    ))}
                  </ul>
                  <a className="btn" href={o.href}>
                    {o.cta}
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <SectionHead eyebrow={LABELS.why} title={h.why.title} />
            <div className="editorial-grid">
              {h.why.items.map((w) => (
                <article className="editorial-item" key={w.h}>
                  <h3>{w.h}</h3>
                  <p>{w.b}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section focus-section" id="how">
          <div className="container focus-inner">
            <div className="section-head">
              <div className="eyebrow">{LABELS.how}</div>
              <h2>{h.how.title}</h2>
              <a className="text-link" href={h.how.link.href}>
                {h.how.link.label}
              </a>
            </div>
            <div className="focus-panel">
              <ul className="plain-list">
                {h.how.bullets.map((b) => (
                  <li key={b}>
                    <Icon name="check" />
                    <div>{b}</div>
                  </li>
                ))}
              </ul>
              {/* 🔴 LOAD-BEARING: without it the Control Centre reads as a
                  replacement system of record. */}
              <p className="focus-foot">{h.how.foot}</p>
            </div>
          </div>
        </section>

        {/* 🔴 Published findings, NOT Novada results. */}
        <section className="section control">
          <div className="container control-inner">
            <SectionHead eyebrow={LABELS.stats} title={h.stats.title} />
            <div className="stat-grid">
              {h.stats.items.map((s) => (
                <div className="stat" key={s.n + s.b}>
                  <p className="stat-n">{s.n}</p>
                  <p className="stat-b">{s.b}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <Testimonials title={h.testimonials.title} items={h.testimonials.items} ratingLabel={h.hero.rating} />

        <Faq title="Frequently asked questions" items={h.faq} email={h.email} />

        {/* ── CHOOSE ── a chooser, not a calendar */}
        <section className="section closing" id="book" aria-labelledby="closing-title">
          <div className="container closing-wrap">
            <div>
              <div className="eyebrow">{LABELS.book}</div>
              <h2 id="closing-title">{h.book.title}</h2>
              <p>{h.book.sub}</p>
            </div>
            <div className="booking-card door-links" id="review">
              {h.offers.map((o) => (
                <a className="door-link" key={o.href} href={o.href}>
                  <span className="door-for">{o.eyebrow}</span>
                  <strong>{o.name}</strong>
                  <span className="door-cta">{o.cta}</span>
                </a>
              ))}
            </div>
          </div>
        </section>
      </main>
      <GptFooter copy={h.footer.copy} cols={h.footer.cols} tagline={h.footer.tagline} email={h.email} />
      <GptSticky label="See the offers" href="#offers" />
    </div>
  );
}
