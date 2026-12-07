import type { Metadata } from "next";
import { notFound } from "next/navigation";

import WcSite from "@/components/wc/WcSite";
import { WC_SITE } from "@/content/wcSite.generated";

/*
 * /workforce-continuity/<page> : the other eight Workforce Continuity
 * pages, each the matching page of the ChatGPT-built site (founder,
 * 7 Dec 2026); see components/wc/WcSite.tsx and
 * tools/wc-site/build_wc_site.py. A static folder beside [slug]
 * (confirmed) wins over this route.
 */
const SLUGS = Object.keys(WC_SITE).filter((s) => s !== "");

export const dynamicParams = false;

export function generateStaticParams() {
  return SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const page = WC_SITE[slug];
  if (!page) return {};
  return {
    title: { absolute: page.title },
    description: page.description,
    alternates: { canonical: `/workforce-continuity/${slug}` },
    openGraph: { locale: "en_AU", siteName: "Novada Tech", title: page.title, description: page.description, type: "website" },
  };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = WC_SITE[slug];
  if (!page) notFound();
  return <WcSite body={page.body} />;
}
