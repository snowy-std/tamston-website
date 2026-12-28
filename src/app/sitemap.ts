import type { MetadataRoute } from "next";
import { SITE } from "@/content/site";
import { PROJECTS } from "@/content/work";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/work", ...PROJECTS.map((p) => `/work/${p.slug}`), "/services", "/process", "/stories", "/about", "/contact", "/privacy"].map((p) => ({ url: `${SITE.url}${p}` }));
}
