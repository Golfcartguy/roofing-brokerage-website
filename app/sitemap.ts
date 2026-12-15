import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

// Public pages to list for search engines. Add new pages here.
const routes: { path: string; priority: number }[] = [
  { path: "", priority: 1 },
  { path: "/residential", priority: 0.9 },
  { path: "/commercial", priority: 0.9 },
  { path: "/request", priority: 0.9 },
  { path: "/about", priority: 0.7 },
  { path: "/privacy", priority: 0.3 },
  { path: "/terms", priority: 0.3 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map(({ path, priority }) => ({
    url: `${site.url}${path}`,
    changeFrequency: "monthly",
    priority,
  }));
}
