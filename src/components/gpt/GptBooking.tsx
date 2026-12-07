"use client";

/*
 * The booking calendar inside the ChatGPT design's review card.
 * Byte-identical in both repos.
 *
 * Same calendars, same attribution and same rules as
 * components/desk/BookingEmbed.tsx (read its header before changing this):
 *  · the URL comes from that file's bookingSrc(), so the per-site calendar
 *    ids and utm_source are never copied here;
 *  · `source` is written to sessionStorage as nvt_booking_source, which the
 *    confirmation page reads;
 *  · the frame is NEVER lazy-loaded, and the provider's resizer is loaded
 *    once per document (WcSiteBehaviour does that for iframe.booking-frame).
 */

import { useEffect } from "react";
import { bookingSrc, type Desk } from "@/components/desk/BookingEmbed";

export default function GptBooking({ desk, source, title }: { desk: Desk; source: string; title: string }) {
  useEffect(() => {
    try {
      sessionStorage.setItem("nvt_booking_source", source);
    } catch {
      /* private browsing; the confirmation page falls back to neutral */
    }
  }, [source]);

  return (
    <iframe
      className="booking-frame"
      src={bookingSrc(desk, source)}
      id={`${desk}_${source}`}
      title={title}
      scrolling="auto"
    />
  );
}
