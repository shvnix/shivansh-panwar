import type { MetadataRoute } from "next";
import { siteConfig } from "@/data/site-config";
import { projects } from "@/data/projects";
import { services } from "@/data/services";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages = ["", "/services"];
  const projectPages = projects.map(({ slug }) => `/projects/${slug}`);
  const servicePages = services.map(({ slug }) => `/services/${slug}`);
  return [...staticPages, ...projectPages, ...servicePages].map((path) => ({
    url: `${siteConfig.url}${path}`,
    changeFrequency: path === "" ? "weekly" : "monthly",
    priority: path === "" ? 1 : path === "/services" ? 0.8 : 0.7,
  }));
}
