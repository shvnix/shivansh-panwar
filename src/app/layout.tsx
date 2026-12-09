import type { Metadata, Viewport } from "next";
import "./globals.css";
import { SiteShell } from "@/components/SiteShell";
import { siteConfig } from "@/data/site-config";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "SHVNIX | Custom Software for Ambitious Businesses",
    template: "%s | SHVNIX",
  },
  description: "SHVNIX builds custom mobile apps, websites, desktop software and APIs for ambitious businesses. Explore our work and get in touch with the team.",
  applicationName: siteConfig.name,
  authors: [{ name: "Shivansh Panwar", url: siteConfig.linkedin }],
  creator: "Shivansh Panwar",
  publisher: siteConfig.name,
  category: "technology",
  icons: { icon: "/favicon.ico", apple: "/apple-icon.png" },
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
    title: "SHVNIX | Custom Software for Ambitious Businesses",
    description: "Custom mobile apps, websites, desktop software and APIs, built with care by SHVNIX.",
    type: "website",
    url: "/",
    siteName: siteConfig.name,
    locale: "en_US",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "SHVNIX — Custom software development for ambitious businesses" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "SHVNIX | Custom Software for Ambitious Businesses",
    description: "Custom mobile apps, websites, desktop software and APIs, built with care by SHVNIX.",
    images: [{ url: "/og-image.png", alt: "SHVNIX — Custom software development for ambitious businesses" }],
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
