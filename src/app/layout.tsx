import type { Metadata, Viewport } from "next";
import "./globals.css";
import { SiteShell } from "@/components/SiteShell";
import { siteConfig } from "@/data/site-config";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "Shivansh Panwar | Software Developer & Freelancer",
    template: "%s | SHVNIX",
  },
  description: "Shivansh Panwar is a software developer and freelancer behind SHVNIX, building custom software for ambitious businesses.",
  applicationName: siteConfig.name,
  authors: [{ name: "Shivansh Panwar", url: siteConfig.linkedin }],
  creator: "Shivansh Panwar",
  publisher: siteConfig.name,
  category: "technology",
  icons: { icon: [{ url: "/favicon.ico" }, { url: "/app-icon.webp", type: "image/webp" }], apple: [{ url: "/apple-icon.png" }] },
  keywords: [
    "custom software development",
    "mobile app development",
    "web application development",
    "desktop software development",
    "API development",
    "Flutter development",
    "SHVNIX",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    title: "Shivansh Panwar | Software Developer & Freelancer",
    description: "Software developer and freelancer Shivansh Panwar builds custom software for ambitious businesses through SHVNIX.",
    type: "website",
    url: "/",
    siteName: siteConfig.name,
    locale: "en_US",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Shivansh Panwar — Software Developer & Freelancer at SHVNIX" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Shivansh Panwar | Software Developer & Freelancer",
    description: "Software developer and freelancer Shivansh Panwar builds custom software for ambitious businesses through SHVNIX.",
    images: [{ url: "/og-image.png", alt: "Shivansh Panwar — Software Developer & Freelancer at SHVNIX" }],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
};
export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#090b0b" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><SiteShell>{children}</SiteShell></body></html>;
}
