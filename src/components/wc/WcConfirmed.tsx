"use client";

/*
 * ══════════════════════════════════════════════════════════════════════
 * WORKFORCE CONTINUITY BOOKING CONFIRMATION. Byte-identical in both
 * repos; the per-market words come in as props from each site's route,
 * src/app/workforce-continuity/confirmed/page.tsx.
 *
 * 🔴 7 Dec 2026: rebuilt in the ChatGPT-built site's design with its own
 * header and footer (WC_SITE_CHROME, generated), like every other
 * Workforce Continuity page.
 *
 * 🔴 ONE PAGE PER MARKET, EVERY INDUSTRY. Founder, 27 Nov 2026: one
 * calendar per market redirects here from every industry page, so nothing
 * on this page may name an industry, a role type or the page the booker
 * came from.
 *
 * ⛔ HIDDEN FROM SEARCH (noindex in the route). Founder, 27 Nov 2026.
 *
 * ⚠️ content_category IS "workforce-continuity", so WC bookings never
 * inflate the care or practices conversions. The base pixel and PageView
 * come from src/app/layout.tsx; this adds the Schedule event only.
 * ══════════════════════════════════════════════════════════════════════
 */

import { useEffect } from "react";
import WcSiteBehaviour from "@/components/wc/WcSiteBehaviour";
import { WC_SITE_CHROME } from "@/content/wcSite.generated";
import { WC_BASE, WC_EMAIL } from "@/content/wc";

const PIXEL_ID = "3515804598723791";
const CATEGORY = "workforce-continuity";
const EVENT_NAME = "Workforce Continuity review";

type Fbq = ((...args: unknown[]) => void) & {
  callMethod?: (...args: unknown[]) => void;
  queue?: unknown[][];
  push?: unknown;
  loaded?: boolean;
  version?: string;
};

function ensureFbq(): Fbq | undefined {
  if (typeof window === "undefined") return undefined;
  const w = window as unknown as { fbq?: Fbq; _fbq?: Fbq };
  if (w.fbq) return w.fbq;
  const n = function (...args: unknown[]) {
    n.callMethod ? n.callMethod(...args) : n.queue!.push(args);
  } as Fbq;
  n.queue = [];
  n.push = n;
  n.loaded = true;
  n.version = "2.0";
  w.fbq = n;
  if (!w._fbq) w._fbq = n;
  const t = document.createElement("script");
  t.async = true;
  t.src = "https://connect.facebook.net/en_US/fbevents.js";
  document.head.appendChild(t);
  return n;
}

export type WcConfirmedCopy = {
  /** "You're booked" lead paragraph. */
  lead: string;
  /** The "have your workforce picture handy" item. */
  prepare: string;
  /** The "what you'll leave with" item. */
  leaveWith: string;
};

const TICK = (
  <svg viewBox="0 0 24 24" fill="none" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="m5 12 4 4L19 6" />
  </svg>
);

export default function WcConfirmed({ copy }: { copy: WcConfirmedCopy }) {
  useEffect(() => {
    try {
      (window as unknown as { dataLayer?: Record<string, unknown>[] }).dataLayer?.push({ event: "wc_review_confirmed" });
    } catch {
      /* analytics must never break the page */
    }
    try {
      const fbq = ensureFbq();
      fbq?.("init", PIXEL_ID);
      fbq?.(
        "track",
        "Schedule",
        { content_name: EVENT_NAME, content_category: CATEGORY },
        { eventID: CATEGORY + "-" + Date.now() + "-" + Math.random().toString(36).slice(2, 10) },
      );
    } catch {
      /* the pixel is blocked; the booking still happened */
    }
  }, []);

  const steps = [
    {
      title: "Check your email",
      body: "Your confirmation and calendar invite are on the way. Check your spam folder if nothing arrives within a few minutes.",
    },
    { title: "Have your workforce picture handy", body: copy.prepare },
    { title: "What you’ll leave with", body: copy.leaveWith },
  ];

  return (
    <div className="gpt-site wc-site">
      <div dangerouslySetInnerHTML={{ __html: WC_SITE_CHROME.header }} />
      <main id="main">
        <div className="hero-wrap">
          <section className="hero container hero--information confirmed-hero" aria-labelledby="hero-title">
            <div className="hero-copy">
              <p className="audience">Booking confirmed</p>
              <h1 id="hero-title">
                Your workforce review <span>is booked.</span>
              </h1>
              <p className="lead">{copy.lead}</p>
              <div className="hero-actions">
                <a className="btn" href={WC_BASE}>
                  Back to Workforce Continuity
                </a>
              </div>
              <p className="cta-note">Free 30-minute review · No obligation</p>
            </div>
          </section>
        </div>
        <section className="section">
          <div className="container">
            <div className="section-head">
              <div className="eyebrow">Before your call</div>
              <h2>
                Three things
                <br />
                worth knowing.
              </h2>
            </div>
            <div className="editorial-grid">
              {steps.map((s) => (
                <article key={s.title} className="editorial-item">
                  <h3>{s.title}</h3>
                  <p>{s.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
        <section className="section closing" aria-labelledby="closing-title">
          <div className="container">
            <div className="eyebrow">Need to reach us before the call?</div>
            <h2 id="closing-title">We’re one email away.</h2>
            <ul className="agenda">
              <li>
                {TICK}
                <a href={`mailto:${WC_EMAIL}`}>{WC_EMAIL}</a>
              </li>
            </ul>
          </div>
        </section>
      </main>
      <div dangerouslySetInnerHTML={{ __html: WC_SITE_CHROME.footer }} />
      <WcSiteBehaviour />
    </div>
  );
}
