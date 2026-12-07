/*
 * ══════════════════════════════════════════════════════════════════════
 * THE CHATGPT-BUILT DESIGN AS REACT PARTS, for pages that are not
 * generated (the AI Workforce pages). Byte-identical in both repos.
 *
 * 🔴 Founder, 7 Dec 2026: the AI Workforce offer uses the same design as
 * the Workforce Continuity site, keeping its own copy. These parts emit
 * the source site's own markup and class names, styled by
 * src/styles/gpt-site.css (generated, scoped to .gpt-site). Anything the
 * source has no part for is in tools/wc-site/ai-additions.css.
 *
 * ⚠️ PLAIN <a>, NEVER next/link, anywhere inside .gpt-site: a full page
 * load is what keeps these routes' CSS from riding along to the next one.
 *
 * ⚠️ THE PHONE NUMBER AND THE CALENDARS ARE NOT IN HERE. Each comes from
 * its own repo (desk/DeskFooter's PHONE, desk/BookingEmbed's bookingSrc),
 * because they differ by site and must never be copied between them.
 * ══════════════════════════════════════════════════════════════════════
 */

import type { ReactNode } from "react";
import WcSiteBehaviour from "@/components/wc/WcSiteBehaviour";
import { PHONE } from "@/components/desk/DeskFooter";

/* ── icons: the source site's own strokes ───────────────────────────── */
const PATHS: Record<string, ReactNode> = {
  check: <path d="m5 12 4 4L19 6" />,
  people: (
    <>
      <circle cx="8" cy="7" r="3" />
      <path d="M2 20v-2a5 5 0 0 1 5-5h2a5 5 0 0 1 5 5v2M16 4a3 3 0 0 1 0 6m1 3a5 5 0 0 1 5 5v2" />
    </>
  ),
  shield: (
    <>
      <path d="m12 3-8 3v6c0 5 8 9 8 9s8-4 8-9V6l-8-3Z" />
      <path d="m8 12 3 3 5-6" />
    </>
  ),
  calendar: (
    <>
      <rect x="3" y="4" width="18" height="17" rx="2" />
      <path d="M7 2v5m10-5v5M3 10h18m-13 6 2 2 5-5" />
    </>
  ),
  chat: <path d="M4 3h16v13H9l-5 5zM8 7h8m-8 4h6" />,
  heart: (
    <>
      <path d="M20.5 4.7a5.4 5.4 0 0 0-7.6 0L12 5.6l-.9-.9a5.4 5.4 0 1 0-7.6 7.6L12 21l8.5-8.7a5.4 5.4 0 0 0 0-7.6Z" />
      <path d="M8 12h8m-4-4v8" />
    </>
  ),
  bolt: <path d="m13 2-8 12h6l-1 8 9-13h-7l1-7Z" />,
  building: (
    <>
      <path d="M3 9 12 4l9 5v12H3zM7 21v-8h10v8M7 16h10" />
      <path d="M9 9h6" />
    </>
  ),
  phone: <path d="M5 4h4l2 5-3 2a11 11 0 0 0 5 5l2-3 5 2v4a2 2 0 0 1-2 2A17 17 0 0 1 3 6a2 2 0 0 1 2-2Z" />,
  doc: (
    <>
      <path d="M6 2h9l5 5v15H6z" />
      <path d="M14 2v6h6M9 13h8M9 17h6" />
    </>
  ),
  link: <path d="M9 15 15 9M10 6l2-2a4.2 4.2 0 0 1 6 6l-2 2M14 18l-2 2a4.2 4.2 0 0 1-6-6l2-2" />,
  chart: <path d="M4 20V10m6 10V4m6 16v-7m4 7H2" />,
};

export function Icon({ name }: { name: keyof typeof PATHS | string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {PATHS[name] ?? PATHS.check}
    </svg>
  );
}

const STAR = "M10 1.6l2.6 5.3 5.8.8-4.2 4.1 1 5.8L10 14.9l-5.2 2.7 1-5.8-4.2-4.1 5.8-.8z";
export function Stars() {
  return (
    <span className="stars">
      {[0, 1, 2, 3, 4].map((i) => (
        <svg key={i} viewBox="0 0 20 20" aria-hidden="true">
          <path d={STAR} />
        </svg>
      ))}
    </span>
  );
}

/** The review rating, unbranded and never a link (founder, 29 Oct 2026). */
export function HeroRating({ label }: { label: string }) {
  return (
    <div className="hero-rating" role="img" aria-label={`Rated 5.0 out of 5 ${label}`}>
      <Stars />
      <strong>5.0</strong>
      <span>{label}</span>
    </div>
  );
}

/** The house lockup: mark + wordmark. */
function Lockup({ footer = false }: { footer?: boolean }) {
  return (
    <>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="brand-mark" src="/favicon.png" alt="" width={34} height={34} />
      <span className={footer ? "brand footer-brand" : "brand"}>
        Novada <i>Tech</i>
      </span>
    </>
  );
}

export type NavLink = { label: string; href: string };

export function GptHeader({
  sub,
  logoHref,
  solutions,
  nav,
  cta,
  showNav = true,
}: {
  /** The small label beside the logo, e.g. "AI Workforce". */
  sub: string;
  logoHref: string;
  /** The "Solution" dropdown. */
  solutions?: { caption: string; links: NavLink[] };
  nav: NavLink[];
  cta: { label: string; short: string; href: string };
  /** False on a paid landing page: no way off the page but the booking. */
  showNav?: boolean;
}) {
  return (
    <header className="site-header" id="top">
      <div className="container nav">
        <a className="logo" href={logoHref} aria-label={logoHref.startsWith("#") ? "Novada Tech, back to top" : "Novada Tech home"}>
          <Lockup />
          <span className="brand-sub">{sub}</span>
        </a>
        {showNav ? (
          <nav className="navlinks" aria-label="Primary navigation">
            {solutions ? (
              <details className="solution-menu">
                <summary>
                  Solution<span className="chevron" aria-hidden="true"></span>
                </summary>
                <div className="solution-dropdown">
                  <p className="dropdown-caption">{solutions.caption}</p>
                  {solutions.links.map((l) => (
                    <a key={l.href} href={l.href}>
                      {l.label}
                    </a>
                  ))}
                </div>
              </details>
            ) : null}
            {nav.map((l) => (
              <a key={l.href} href={l.href}>
                {l.label}
              </a>
            ))}
          </nav>
        ) : null}
        <a className="btn review-link" data-placement="header" href={cta.href}>
          <span className="header-full">{cta.label}</span>
          <span className="header-short">{cta.short}</span>
        </a>
        {showNav ? (
          <details className="mobile-menu">
            <summary>
              <span className="menu-lines" aria-hidden="true"></span>Menu
            </summary>
            <nav aria-label="Mobile navigation">
              {solutions ? (
                <details className="mobile-solutions">
                  <summary>
                    Solution<span className="chevron" aria-hidden="true"></span>
                  </summary>
                  <div className="mobile-industry-links">
                    {solutions.links.map((l) => (
                      <a key={l.href} href={l.href}>
                        {l.label}
                      </a>
                    ))}
                  </div>
                </details>
              ) : null}
              {nav.map((l) => (
                <a key={l.href} href={l.href}>
                  {l.label}
                </a>
              ))}
              <a className="menu-cta" href={cta.href}>
                {cta.label}
              </a>
            </nav>
          </details>
        ) : null}
      </div>
    </header>
  );
}

export function GptFooter({
  copy,
  cols,
  tagline,
  email = "support@novadatech.com.au",
  minimal = false,
}: {
  copy: ReactNode;
  cols: { title: string; links: NavLink[] }[];
  tagline: string;
  email?: string;
  /** The paid-landing-page footer: no navigation, privacy opens in a new tab. */
  minimal?: boolean;
}) {
  const tel = `tel:${PHONE.replace(/[^\d+]/g, "")}`;
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-intro">
          <span className="logo footer-logo">
            <Lockup footer />
          </span>
          <p className="footer-copy">{copy}</p>
        </div>
        {minimal
          ? null
          : cols.map((c) => (
              <nav key={c.title} className="footer-col" aria-label={c.title}>
                <h2>{c.title}</h2>
                <ul>
                  {c.links.map((l) => (
                    <li key={l.href + l.label}>
                      <a href={l.href}>{l.label}</a>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
        <nav className="footer-col" aria-label="Contact">
          <h2>Contact</h2>
          <ul>
            <li>
              <a href={`mailto:${email}`}>{email}</a>
            </li>
            <li>
              <a href={tel}>{PHONE}</a>
            </li>
          </ul>
        </nav>
      </div>
      <div className="container footer-bottom">
        {minimal ? (
          <small>
            © 2026 Novada Tech ·{" "}
            {/* New tab on purpose: the only link off a paid page. */}
            <a href="/privacy-policy" target="_blank" rel="noopener noreferrer">
              Privacy policy
            </a>
          </small>
        ) : (
          <small>
            © 2026 Novada Tech · <a href="/privacy-policy">Privacy policy</a> · <a href="/terms-of-service">Terms of service</a>
          </small>
        )}
        <p>{tagline}</p>
        <a href={`mailto:${email}`}>{email}</a>
      </div>
    </footer>
  );
}

/** The mobile sticky booking bar, plus the site's menu/sticky behaviour. */
export function GptSticky({ label, href }: { label: string; href: string }) {
  return (
    <>
      <div className="sticky-cta" aria-label={label} aria-hidden="true">
        <a className="btn review-link" href={href} data-placement="mobile-sticky" tabIndex={-1}>
          {label}
        </a>
      </div>
      <WcSiteBehaviour />
    </>
  );
}

export function SectionHead({ eyebrow, title, sub, id }: { eyebrow?: string; title: ReactNode; sub?: ReactNode; id?: string }) {
  return (
    <div className="section-head">
      {eyebrow ? <div className="eyebrow">{eyebrow}</div> : null}
      <h2 id={id}>{title}</h2>
      {sub ? <p>{sub}</p> : null}
    </div>
  );
}

export type Testimonial = { org: string; name: string; quote: string };
const CLIENT_LOGO: Record<string, string> = {
  "Maxicare Plus": "maxicare.png",
  "Morning Star Community Services": "morningstar.png",
  "Support Link": "supportslink.png",
};

/** 🔴 Quotes verbatim and founder-supplied. Never reworded or trimmed. */
export function Testimonials({ title, items, ratingLabel }: { title: ReactNode; items: Testimonial[]; ratingLabel: string }) {
  return (
    <section className="section testimonials" aria-labelledby="testimonials-title">
      <div className="container">
        <div className="testimonials-head">
          <div className="section-head">
            <div className="eyebrow">What our clients say</div>
            <h2 id="testimonials-title">{title}</h2>
          </div>
          <div className="testimonials-score">
            <Stars />
            <p>
              <strong>5.0</strong> {ratingLabel}
            </p>
          </div>
        </div>
        <div className="testimonial-grid">
          {items.map((t) => {
            const [role, person] = t.name.split(",").map((x) => x.trim());
            return (
              <figure key={t.org} className="testimonial-card">
                <Stars />
                <blockquote>
                  <p>“{t.quote}”</p>
                </blockquote>
                <figcaption>
                  {CLIENT_LOGO[t.org] ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img className="testimonial-logo" src={`/clients/${CLIENT_LOGO[t.org]}`} alt="" loading="lazy" />
                  ) : null}
                  <span>
                    <strong>{person ?? t.name}</strong>
                    {person ? `${role}, ${t.org}` : t.org}
                  </span>
                </figcaption>
              </figure>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function Faq({ title, sub, items, email }: { title: ReactNode; sub?: string; items: { q: string; a: string }[]; email: string }) {
  return (
    <section className="section faq" id="faq" aria-labelledby="faq-title">
      <div className="container faq-wrap">
        <div className="section-head">
          <div className="eyebrow">FAQ</div>
          <h2 id="faq-title">{title}</h2>
          {sub ? <p>{sub}</p> : null}
          <a className="text-link" href={`mailto:${email}?subject=Question%20about%20the%20Novada%20AI%20Workforce`}>
            Ask us a question
          </a>
        </div>
        <div className="faq-list">
          {items.map((f) => (
            <details key={f.q}>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
