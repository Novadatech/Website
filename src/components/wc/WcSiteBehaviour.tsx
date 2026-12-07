"use client";

/*
 * The behaviour of the ChatGPT-built Workforce Continuity site
 * (its assets/site.js), ported as is, plus the booking calendar's resizer.
 * Byte-identical in both repos.
 *
 *  · The Solution and mobile menus close on a link click, on Escape and
 *    on a click outside.
 *  · The mobile sticky CTA shows once the hero button has scrolled past
 *    and hides while the review card is on screen. The source watched the
 *    email button; the calendar replaced it, so this watches #review.
 *  · ⚠️ The calendar's resizer (form_embed.js) loads ONCE per document and
 *    is never removed, and the frame is never lazy-loaded. Both rules come
 *    from components/desk/BookingEmbed.tsx, which learned them the hard
 *    way: a second copy of the script or a frame that has not fetched when
 *    it scans breaks the height handshake. Without the resizer the widget
 *    grows to 1,100-1,340px once a date is picked and the visitor has to
 *    scroll inside the frame to reach the times (measured 27 Nov 2026).
 */

import { useEffect } from "react";

const RESIZER_SRC = "https://link.novadatech.com/js/form_embed.js";

function ensureResizer() {
  if (document.querySelector(`script[src="${RESIZER_SRC}"]`)) return;
  const script = document.createElement("script");
  script.src = RESIZER_SRC;
  script.async = true;
  document.body.appendChild(script);
}

export default function WcSiteBehaviour() {
  useEffect(() => {
    if (document.querySelector("iframe.booking-frame")) ensureResizer();

    const menus = Array.from(document.querySelectorAll<HTMLDetailsElement>(".solution-menu, .mobile-menu"));
    const closeMenus = () => menus.forEach((m) => (m.open = false));
    const cleanups: (() => void)[] = [];
    menus.forEach((menu) => {
      menu.querySelectorAll("a").forEach((a) => {
        a.addEventListener("click", closeMenus);
        cleanups.push(() => a.removeEventListener("click", closeMenus));
      });
      const onKey = (e: KeyboardEvent) => {
        if (e.key === "Escape") {
          e.preventDefault();
          menu.open = false;
          menu.querySelector("summary")?.focus();
        }
      };
      menu.addEventListener("keydown", onKey);
      cleanups.push(() => menu.removeEventListener("keydown", onKey));
    });
    const onDocClick = (e: MouseEvent) => {
      menus.forEach((m) => {
        if (!m.contains(e.target as Node)) m.open = false;
      });
    };
    document.addEventListener("click", onDocClick);
    cleanups.push(() => document.removeEventListener("click", onDocClick));

    const sticky = document.querySelector<HTMLElement>(".sticky-cta");
    const hero = document.querySelector("#hero-cta");
    /* #review on Workforce Continuity, #book on the AI Workforce pages. */
    const closing = document.querySelector("#review") ?? document.querySelector("#book");
    if (sticky && hero && closing && "IntersectionObserver" in window) {
      const link = sticky.querySelector("a");
      let heroPassed = false;
      let closingVisible = false;
      const update = () => {
        const visible = heroPassed && !closingVisible;
        sticky.classList.toggle("visible", visible);
        if (link) link.tabIndex = visible ? 0 : -1;
        sticky.setAttribute("aria-hidden", visible ? "false" : "true");
      };
      document.body.classList.add("has-sticky");
      const a = new IntersectionObserver(([entry]) => {
        heroPassed = !entry.isIntersecting && entry.boundingClientRect.bottom < 0;
        update();
      });
      a.observe(hero);
      const b = new IntersectionObserver(([entry]) => {
        closingVisible = entry.isIntersecting;
        update();
      });
      b.observe(closing);
      cleanups.push(() => {
        a.disconnect();
        b.disconnect();
        document.body.classList.remove("has-sticky");
      });
    }
    return () => cleanups.forEach((c) => c());
  }, []);

  return null;
}
