import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { blogArticles } from "@/lib/blog";
import { services } from "@/lib/services";
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "",
    "/about",
    "/services",
    ...services.map((s) => `/services/${s.slug}`),
    "/blog",
    ...blogArticles.map((a) => `/blog/${a.slug}`),
    "/contact",
    "/privacy-policy",
    "/terms",
    "/disclaimer",
  ];
  return paths.map((path) => ({
    url: `${site.url}${path}`,
    changeFrequency: "monthly",
    priority: path === "" ? 1 : path === "/blog" ? 0.8 : 0.7,
  }));
}
export const dynamic = "force-static";
