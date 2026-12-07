"use client";

/*
 * The single booking calendar, embedded on the home page and on both
 * offer pages. One conversion event for the whole site.
 *
 * ══════════════════════════════════════════════════════════════════════
 * ⚠️ THIS COMPONENT HAS BROKEN BEFORE. Read this before changing it.
 *
 * Reported 2026-09-06: the calendar sometimes did not load, and sometimes
 * took a long time. Three separate causes, all fixed here.
 *
 *  1. LAZY LOADING. loading="lazy" was added earlier the same day as a
 *     performance change and was a mistake. The frame sits roughly ten
 *     thousand pixels down, so lazy meant the fetch did not even START
 *     until the visitor scrolled to it, and the provider's widget takes
 *     between 0.6 and 2.1 seconds to respond (measured). Worse, the
 *     resizer script scans for frames when IT loads: with a lazy frame
 *     that has not fetched, the child never completes its handshake, so
 *     the height negotiation can fail outright. The calendar is the
 *     conversion event for the entire site. It loads eagerly. Do not
 *     reintroduce lazy loading here.
 *
 *  2. THE RESIZER SCRIPT WAS ADDED AND REMOVED PER MOUNT. Every instance
 *     appended https://link.novadatech.com/js/form_embed.js on mount and
 *     removed the tag on unmount. Removing a script tag does not undo its
 *     side effects, so on a client-side navigation between two pages that
 *     both embed the calendar, the script was executed twice. Scripts
 *     like this typically guard against double initialisation, which
 *     means the SECOND page's iframe may never be registered and never
 *     resizes. It is now loaded once per document, idempotently, and
 *     never removed.
 *
 *  3. NO FALLBACK IF THE HANDSHAKE NEVER HAPPENS. The frame was
 *     scrolling="no" with overflow hidden and a fixed minimum height, so
 *     if the resizer failed the calendar was silently clipped and the
 *     visitor could not reach the button. It now allows its own scrolling,
 *     so a failed handshake degrades to a scrollable calendar rather than
 *     an unusable one.
 *
 *     The 760px floor is deliberate and was re-checked on 2026-09-06. A
 *     capture appeared to show the widget clipped mid-way through the time
 *     slots, which looks like a height bug; it is not. The slot column is
 *     the widget's OWN internal scroll area and renders that way at any
 *     frame height. Raising the floor does not reveal more slots, it just
 *     risks white space under the widget once the resizer reports a
 *     shorter height. Leave it at 760 and let the resizer do its job.
 *
 * A placeholder sits behind the frame and is covered when the widget
 * paints. That is not decoration: the provider's widget is regularly over
 * a second, and a blank bordered box reads as broken.
 * ══════════════════════════════════════════════════════════════════════
 *
 * ⚠️ THIS IS THE CLINIC CALENDAR, and it is a DIFFERENT calendar from the
 * one the care site uses. Its title in the booking platform reads "Book a
 * Clinic Desk Review", which matches this site. Do not point this site at
 * the care calendar or vice versa: they are the only thing separating
 * clinic bookings from care bookings in the CRM.
 *
 * ⚠️ Snapshot the calendar before any edit there: a partial save silently
 * reverts the duration and the redirect target.
 *
 * `source` is written to sessionStorage as nvt_booking_source and read by
 * /review-confirmed to tailor its next steps, so it must name the page.
 */

import { useEffect, useState } from "react";
import { CARD, MICRO } from "./tokens";
import { CTA_LABEL } from "@/content/offers";

/*
 * ══════════════════════════════════════════════════════════════════════
 * ⚠️ ONE CALENDAR PER DESK. Not per offer, and not per domain.
 *
 * This domain loads SIX calendars; which one appears is decided by the
 * DESK the reader is standing on. Each redirects to its own confirmation
 * page on novadatech.com.au.
 *
 * ⚠️ novadatech.com NO LONGER SHARES THESE. It owns US calendars of
 * its own. The line here used to say "both domains load the same four",
 * which stopped being true when the US calendars were created.
 *
 *   practices-revenue-audit   dkDB0IYyu8LRjFdUfsYb   Workforce Practice Desk
 *   practices-patient-booking 7Jpcos7VK92p2vDDTdvE   Patient Access Desk

 * 🔴 THE PRACTICES CALENDAR NAMES ARE STALE TOO, and the mapping
 * follows the founder's replacement decision rather than the names:
 * the Revenue Leakage Audit took over from the Workforce Desk, and
 * Patient Booking took over from the Patient Access Desk. So
 * "Workforce Practice Desk" is the AUDIT calendar. Do not reassign
 * these by name.
 *   care-rostering            InaO8Qj92uCQ8BglSMhW   Operations Desk Review
 *   care-continuity           8J16HJQJHvwiqzmxaEEm   Workforce Care Desk Review

 * 🔴 ONE CALENDAR PER CARE PILLAR, by founder decision on 14 October
 * 2026: a provider may want only one half, and each half feeds its own
 * pipeline. The two GHL calendars keep their existing names, so
 * "Operations Desk Review" is the ROSTERING calendar and "Workforce Care
 * Desk Review" is the CONTINUITY one. Those names are stale and the
 * mapping is therefore not guessable. Do not reassign them by name.
 *
 * ⚠️ THE HUB CARRIES NO CALENDAR. With two entry points it cannot:
 * a calendar on /care would be named for one pillar and wrong for the
 * other at the moment of commitment, and the booking would enter the
 * wrong pipeline. The hub recommends a starting half instead. If anyone
 * adds a calendar there, read the comment at the top of /care first.
 *
 * 🔴 ONLY TWO OF THE SIX ARE LIVE, AND THIS BLOCK USED TO CLAIM
 * ALL FIVE WERE. The four pillar offers were retired on 10 November
 * 2026 and their calendars DISABLED in the booking platform, so
 * practices-revenue-audit, practices-patient-booking, care-rostering
 * and care-continuity are dead entries: no page embeds them, and a
 * grep for `desk="` confirms it. They are kept because the archived
 * routes are part of this estate's history, not because they work.
 *
 * The live pair is care-ai-workforce and practices-ai-workforce, each
 * redirecting to its own confirmation page on novadatech.com.au: the
 * desk a booking belongs to is decided once, here, and carried all the
 * way through.
 *
 * ⚠️ DO NOT REVIVE A DEAD KEY BY POINTING IT AT A LIVE
 * CALENDAR. The confirmation page it lands on names a retired offer.
 *
 * ⚠️ `desk` IS REQUIRED AND HAS NO DEFAULT. A default is how the wrong
 * calendar ships silently: the page compiles, the widget loads, and
 * nothing looks wrong until somebody reads the heading on the booking
 * form or a lead turns up in the wrong pipeline.
 *
 * ⚠️ A CALENDAR BELONGS TO A DESK, so any page that has NOT established
 * which desk the reader wants must offer the choice instead of guessing.
 * That is why the router homepage and both hubs carry two links rather
 * than an embed.
 *
 * ⚠️ Snapshot a calendar before any edit in the provider's UI: a partial
 * save silently reverts the duration and the redirect. The read field is
 * formSubmitRedirectUrl, the write field is formSubmitRedirectURL.
 * ══════════════════════════════════════════════════════════════════════
 */
export type Desk =
  | "practices-revenue-audit"
  | "practices-patient-booking"
  | "care-rostering"
  | "care-continuity"
  | "care-ai-workforce"
  | "practices-ai-workforce";

const CALENDARS: Record<Desk, string> = {
  "practices-revenue-audit": "dkDB0IYyu8LRjFdUfsYb",
  "practices-patient-booking": "7Jpcos7VK92p2vDDTdvE",
  "care-rostering": "InaO8Qj92uCQ8BglSMhW",
  "care-continuity": "8J16HJQJHvwiqzmxaEEm",

  /* ✅ CARE AI WORKFORCE, supplied and wired 8 November 2026.
     VERIFIED BY NAME against the API before wiring, never by a label:
     it returns "Book an AI Workforce Review", slug
     novada-ai-workforce-review, 30 minutes, Mon-Fri 08:00-16:30
     Sydney, active. Checking the name matters more here than anywhere
     else on the estate: the two care calendars above carry stale names
     that were once recorded the wrong way round, and that cost a real
     booking error on 3 November 2026.

     ✅ ITS REDIRECT WAS ALREADY CORRECT when this was wired:
     https://novadatech.com.au/care/ai-workforce/confirmed. Nothing in
     this code sets that, so do not assume the next calendar arrives
     the same way. Read it back from the API. */
  "care-ai-workforce": "WP6oumjuphxHD9rJBNKX",

  /* ✅ PRACTICES AI WORKFORCE, supplied and wired 11 November 2026.
     VERIFIED AGAINST THE API BEFORE WIRING, by name AND by redirect:
     it returns "Book an AI Practice Workforce Review", slug
     novada-ai-practice-workforce-review, round robin, 30 minutes,
     active, redirecting to
     https://novadatech.com.au/practices/ai-workforce/confirmed.
     Open hours Mon-Fri 08:00-17:00 Sydney; asked for real slots it
     returns Mon-Fri 08:00-16:30, 18 a day.

     🔴 THE US TWIN IS A DIFFERENT CALENDAR AND THE TWO NAMES
     DIFFER BY A "(US)" SUFFIX ALONE: 5HSmC49oSRPz4uo5sbnW, "Book an
     AI Practice Workforce Review (US)", which redirects to
     novadatech.com. That makes this the easiest pair on the estate to
     swap by accident, and a swap sends an Australian booker to a US
     confirmation page offering US times. Check the id, never the
     name. */
  "practices-ai-workforce": "iQpl893fxMU0WVY5VGXr",
};
const RESIZER_SRC = "https://link.novadatech.com/js/form_embed.js";

/**
 * The booking widget URL for a desk, attributed to the page that embeds
 * it. Exported so the ChatGPT-design pages (components/gpt) book through
 * exactly the same calendars and attribution as this component.
 */
export function bookingSrc(desk: Desk, source: string): string {
  return (
    `https://link.novadatech.com/widget/booking/${CALENDARS[desk]}` +
    `?utm_source=novadatech.com.au&utm_medium=website&utm_campaign=${desk}` +
    `&utm_content=${encodeURIComponent(source)}`
  );
}

/**
 * Load the provider's iframe resizer once per document. Idempotent by
 * design: several pages embed the calendar, and a client-side navigation
 * between two of them must not execute the script a second time. Never
 * removed, because removing the tag would not undo the listeners it
 * registers and re-adding it is exactly what broke the handshake.
 */
function ensureResizer() {
  if (typeof document === "undefined") return;
  if (document.querySelector(`script[src="${RESIZER_SRC}"]`)) return;
  const script = document.createElement("script");
  script.src = RESIZER_SRC;
  script.async = true;
  document.body.appendChild(script);
}

export default function BookingEmbed({
  desk,
  source,
  title = `${CTA_LABEL} with Novada`,
  tone = "light",
}: {
  /** Which desk's calendar to load. Required: see the note above. */
  desk: Desk;
  /** CRM attribution: which page produced the booking. */
  source: string;
  title?: string;
  /** The calendar iframe is always white, so on dark pages we frame it in
      a dark surface instead of a light card, which stops it reading as a
      pasted-in slab. */
  tone?: "light" | "dark";
}) {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    // Tell the confirmation page which page produced the booking so it can
    // tailor its next steps. Same-tab only, which is how the redirect flows.
    try {
      sessionStorage.setItem("nvt_booking_source", source);
    } catch {
      /* private browsing; the confirmation page falls back to neutral */
    }
    ensureResizer();
  }, [source]);

  const src = bookingSrc(desk, source);

  const dark = tone === "dark";
  /* Concentric radii: the iframe's own 10px corner sits inside 8px of
     padding, so the frame is 18px. Mismatched nested corners are the
     most common reason an interface feels slightly wrong. */
  const frame = dark
    ? "overflow-hidden rounded-xl border border-white/10 bg-white/[0.04] p-2"
    : `${CARD} overflow-hidden rounded-xl p-2`;

  return (
    <div className={frame}>
      <div className="relative min-h-[760px]">
        {/* Placeholder. Covered the moment the widget paints. */}
        {!loaded ? (
          <div
            aria-hidden
            className={`absolute inset-0 flex items-center justify-center rounded-md ${
              dark ? "bg-white/[0.03]" : "bg-ink-50"
            }`}
          >
            <span
              className={`${MICRO} ${dark ? "text-white/60" : "text-ink-400"}`}
            >
              Loading the calendar
            </span>
          </div>
        ) : null}

        <iframe
          src={src}
          onLoad={() => setLoaded(true)}
          style={{
            position: "relative",
            width: "100%",
            minHeight: "760px",
            border: "none",
            display: "block",
            borderRadius: "10px",
          }}
          /* Allows its own scrolling on purpose: if the resizer handshake
             never completes, a scrollable calendar is usable and a clipped
             one is not. */
          scrolling="auto"
          id={`${CALENDARS[desk]}_${source}`}
          title={title}
        />
      </div>
    </div>
  );
}
