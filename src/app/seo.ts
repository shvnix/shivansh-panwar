import type { Metadata } from "next";
import { siteConfig } from "@/data/site-config";

export function createPageMetadata(title: string, description: string, path: string): Metadata {
  const canonical = `${siteConfig.url}${path}`;
  const image = `${siteConfig.url}/og-image.png`;
  return {
    title,
    description,
    alternates: { canonical },
    openGraph: { type: "website", url: canonical, siteName: siteConfig.name, title, description, locale: "en_US", images: [{ url: image, width: 1200, height: 630, alt: `${title} — SHVNIX` }] },
    twitter: { card: "summary_large_image", title, description, images: [{ url: image, alt: `${title} — SHVNIX` }] },
  };
}
