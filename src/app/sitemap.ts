import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { blogArticles } from "@/lib/blog";
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "",
    "/about",
    "/blog",
    ...blogArticles.map((a) => `/blog/${a.slug}`),
    "/contact",
    "/privacy-policy",
    "/terms",
  ];
  return paths.map((path) => ({
    url: `${site.url}${path}`,
    changeFrequency: "monthly",
    priority: path === "" ? 1 : path === "/blog" ? 0.8 : 0.7,
  }));
}
export const dynamic = "force-static";
