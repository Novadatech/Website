/*
 * ══════════════════════════════════════════════════════════════════════
 * WORKFORCE CONTINUITY: ONE PAGE OF THE CHATGPT-BUILT SITE.
 * Byte-identical in both repos.
 *
 * 🔴 Founder, 7 Dec 2026: the offer must look EXACTLY like
 * https://novada-workforce-continuity-2026.marinehawk16.chatgpt.site/ .
 * So the page is that site's own HTML (src/content/wcSite.generated.ts)
 * and its own CSS (app/workforce-continuity/wc-site.css), and the only
 * changes are the permitted ones: our logo, nothing illustrative or "not
 * live", the 5.0 / 77 reviews rating, the testimonials and the booking
 * calendar. All of them are made in tools/wc-site/build_wc_site.py in the
 * AU repo, which writes both repos. ⛔ Do not hand-edit the generated
 * file: the next run of the generator overwrites it.
 *
 * Its links are plain <a> tags, so every move between pages is a full
 * page load: the site's CSS never leaks into the rest of novadatech.
 * ══════════════════════════════════════════════════════════════════════
 */

import WcSiteBehaviour from "@/components/wc/WcSiteBehaviour";

export default function WcSite({ body }: { body: string }) {
  return (
    <>
      <div className="gpt-site wc-site" dangerouslySetInnerHTML={{ __html: body }} />
      <WcSiteBehaviour />
    </>
  );
}
