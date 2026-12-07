"use client";

/*
 * ══════════════════════════════════════════════════════════════════════
 * THE BOOKING CONFIRMATION. One scaffold, one page per OFFER.
 *
 *   novadatech.com.au/care/ai-workforce/confirmed
 *   novadatech.com.au/practices/ai-workforce/confirmed
 *
 * 🔴 REBUILT IN THE LANDING-PAGE DESIGN ON 10 NOVEMBER 2026. It used to
 * render DeskNav on a white ground with the condensed uppercase display
 * face, which is the design the four surviving pages were rebuilt AWAY
 * from. A booker who clicked a cream, serif page and then landed on a
 * white, condensed one has every reason to think they left the site, at
 * the single moment in the funnel where confidence matters most. The
 * ground, the face, the header and the footer now match the page the
 * booking came from.
 *
 * ⚠️ TWO PAGES NOW, NOT FOUR. The four desk confirmations
 * (care/rostering, care/workforce, practices/revenue-audit,
 * practices/patient-booking) were archived with their offers on
 * 10 November 2026 and their calendars disabled. Their paths 308 here.
 *
 * ⚠️ PER-MARKET WORDING IS ALLOWED AGAIN ON THIS DOMAIN, and that is a
 * reversal worth reading twice. The old rule was market-neutral copy,
 * because one calendar per desk served both countries and so one
 * confirmation page received both. It no longer does: the AI Workforce
 * calendars are split by market (WP6oumjuphxHD9rJBNKX redirects here,
 * 2p2Kf8boNRAn4f9dy28a redirects to the .com copy), so this page
 * receives Australian bookers only and may say roster, support worker
 * and participant. THE RULE FOLLOWS WHETHER ONE PAGE CAN RECEIVE MORE
 * THAN ONE MARKET. It has inverted three times; check the calendar
 * split before trusting either version of it.
 *
 * ⚠️ content_category STAYS THE OFFER ("practices" / "care"), because
 * the Meta custom conversions are defined on it. The DESK goes in
 * content_name. Do not move the offer into content_name or the
 * conversions stop matching.
 *
 * ⚠️ HOW TO VERIFY THE PIXEL FIRES. Not by grepping the HTML, where it
 * does not appear, and not with request interception, which reports a
 * false negative because fbevents.js uses a transport Playwright's
 * page.route cannot see. Block connect.facebook.net so fbq stays a
 * queueing stub, then read window.fbq.queue.
 *
 * ⚠️ THE BASE PIXEL AND PageView COME FROM src/app/layout.tsx. This
 * file adds the Schedule event only. ensureFbq is idempotent and
 * returns the existing fbq, so PageView is never fired twice.
 * 🔴 7 DECEMBER 2026: RE-STYLED IN THE CHATGPT-BUILT DESIGN with the AI
 * Workforce pages (founder: "Use this new design"), so a booker lands on
 * the same design they booked from. The pixel, the Google Ads hook and
 * the wording are unchanged; only the render below is new.
 * ══════════════════════════════════════════════════════════════════════
 */

import { useEffect, useState, type ComponentType } from "react";
import Script from "next/script";
import { Check, Mail, ClipboardList, FileText } from "lucide-react";
import { GptFooter, GptHeader, GptSticky, Icon } from "@/components/gpt/Gpt";
import { AUDIENCES, POSITION } from "@/content/offers";

const PIXEL_ID = "3515804598723791";

/*
 * Meta's own bootstrap. Idempotent, and the stub it installs QUEUES
 * calls until fbevents.js loads, so the event survives regardless of
 * script ordering.
 */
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

function track(event: string) {
  try {
    (
      window as unknown as { dataLayer?: Record<string, unknown>[] }
    ).dataLayer?.push({ event });
  } catch {
    /* analytics must never break the page */
  }
}

/** Neutral copy is required; the market variants are optional polish. */
export type Copy = { neutral: string; us?: string; au?: string };

export type ConfirmedPageProps = {
  /** The offer, for content_category. Fixed by the URL. */
  offer: "practices" | "care";
  /** Meta content_name. Names the booking, e.g. "AI Workforce demo". */
  eventName: string;
  /** The "have your numbers handy" line. `neutral` must stand alone. */
  numbers: Copy;
  /** Where "back" goes, and what it is called. */
  backHref: string;
  backLabel: string;
  /** The contact route shown. */
  contactEmail: string;
  /**
   * Google Ads conversion, where this page owns one.
   *
   * ⚠️ ONLY ONE PAGE SHOULD EVER CARRY A GIVEN LABEL. Putting the care
   * label on a practices page counts practice bookings as care
   * conversions. Loading a page that has one fires a REAL conversion.
   *
   * 🔴 NO PAGE ON THIS SITE PASSES IT TODAY. The label
   * AW-16650862607/o6ELCPGhgYwcEI-A4IM- lived on /care/operations/confirmed
   * and /confirmed-call, both archived on 10 November 2026, so Google Ads
   * currently records NO conversion for any booking. Flagged to the
   * founder; wire it here when a conversion action for this offer exists.
   */
  googleAdsSendTo?: string;
};

export default function ConfirmedPage({
  offer,
  eventName,
  numbers,
  backHref,
  backLabel,
  contactEmail,
  googleAdsSendTo,
}: ConfirmedPageProps) {
  const [market, setMarket] = useState<"us" | "au" | null>(null);

  useEffect(() => {
    track("desk_review_confirmed");

    /* Progressive enhancement only. If the widget forwarded a market
       hint to the redirect we use that market's wording; if it did not,
       and it may well not, the neutral copy already reads correctly. */
    try {
      const q = new URLSearchParams(window.location.search);
      const hint = (q.get("market") || q.get("utm_source") || "").toLowerCase();
      if (hint.includes("com.au") || hint === "au") setMarket("au");
      else if (hint.includes("novadatech.com") || hint === "us") setMarket("us");
    } catch {
      /* neutral copy is the correct fallback */
    }

    try {
      const fbq = ensureFbq();
      fbq?.("init", PIXEL_ID);
      fbq?.(
        "track",
        "Schedule",
        { content_name: eventName, content_category: offer },
        {
          eventID:
            offer +
            "-" +
            Date.now() +
            "-" +
            Math.random().toString(36).slice(2, 10),
        },
      );
    } catch {
      /* the pixel is blocked; the booking still happened */
    }
  }, [offer, eventName]);

  const steps: {
    icon: ComponentType<{ className?: string; strokeWidth?: number }>;
    title: string;
    body: string;
  }[] = [
    {
      icon: Mail,
      title: "Check your email",
      body: "Your confirmation and calendar invite are on the way. Check spam if nothing arrives within a few minutes.",
    },
    {
      icon: ClipboardList,
      title: "Have your numbers handy",
      body: (market && numbers[market]) || numbers.neutral,
    },
    {
      icon: FileText,
      title: "What you'll leave with",
      body: "An honest assessment of whether this fits, including if it does not, and what the AI Workforce would take over, side by side and in writing.",
    },
  ];

  const links = AUDIENCES.map((a) => ({ label: a.name, href: a.href }));
  return (
    <div className="gpt-site ai-site">
      {googleAdsSendTo ? (
        <Script id="gtag-conversion-confirmed" strategy="afterInteractive">
          {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}
gtag('event','conversion',{'send_to':'${googleAdsSendTo}'});`}
        </Script>
      ) : null}

      {/* ⚠️ THE HEADER CTA POINTS BACK AT THE OFFER, NOT AT #book. This
          page has no booking section, and inviting somebody who has just
          booked to book again is how a calendar fills with duplicates. */}
      <GptHeader
        sub="AI Workforce"
        logoHref="/ai-workforce"
        solutions={{ caption: "Choose your solution", links }}
        nav={[{ label: "About", href: "/why-novada" }]}
        cta={{ label: "See the offer", short: "The offer", href: backHref }}
      />

      <main id="main">
        <div className="hero-wrap">
          <section className="hero container hero--information confirmed-hero" aria-labelledby="hero-title">
            <div className="hero-copy">
              <p className="audience">Booking confirmed</p>
              <h1 id="hero-title">
                You are booked. <span>Here is what to have ready.</span>
              </h1>
              <p className="lead">
                Your calendar invite is on its way. It is thirty minutes and
                nothing is signed on the call. The three notes below are worth
                two minutes of preparation, and they are the difference between
                a general conversation and a specific one.
              </p>
              <div className="hero-actions">
                <a className="btn" href={backHref}>
                  {backLabel}
                </a>
              </div>
            </div>
          </section>
        </div>

        <section className="section">
          <div className="container">
            <div className="editorial-grid">
              {steps.map((st) => (
                <article key={st.title} className="editorial-item">
                  <h3>{st.title}</h3>
                  <p>{st.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section closing" aria-labelledby="closing-title">
          <div className="container">
            <div className="eyebrow">Need to reach us before the call?</div>
            <ul className="agenda">
              <li>
                <Icon name="check" />
                <a id="closing-title" href={`mailto:${contactEmail}`}>
                  {contactEmail}
                </a>
              </li>
            </ul>
          </div>
        </section>
      </main>

      <GptFooter
        copy={`${POSITION} Alongside your team, never instead of them.`}
        cols={[{ title: "Who we run it for", links: [...links, { label: "Why Novada", href: "/why-novada" }] }]}
        tagline="Our own team. Never a call centre."
        email={contactEmail}
      />
      <GptSticky label="See the offer" href={backHref} />
    </div>
  );
}
