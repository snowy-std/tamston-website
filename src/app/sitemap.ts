import type { MetadataRoute } from "next";
import { SITE } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/services", "/process", "/about", "/contact"].map((p) => ({ url: `${SITE.url}${p}` }));
}
