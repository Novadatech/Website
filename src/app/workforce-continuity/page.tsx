import type { Metadata } from "next";

import WcSite from "@/components/wc/WcSite";
import { WC_SITE } from "@/content/wcSite.generated";

/*
 * /workforce-continuity : the Workforce Continuity home. The page is the
 * ChatGPT-built site's home page (founder, 7 Dec 2026); see
 * components/wc/WcSite.tsx and tools/wc-site/build_wc_site.py.
 */
const page = WC_SITE[""];

export const metadata: Metadata = {
  title: { absolute: page.title },
  description: page.description,
  alternates: { canonical: "/workforce-continuity" },
  openGraph: { locale: "en_AU", siteName: "Novada Tech", title: page.title, description: page.description, type: "website" },
};

export default function Page() {
  return <WcSite body={page.body} />;
}
