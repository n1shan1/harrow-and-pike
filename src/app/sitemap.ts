import type { MetadataRoute } from "next";
import { PAGES, SITE_URL } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", ...PAGES.map(([href]) => href), "/inspection", "/privacy"].map((path) => ({ url: `${SITE_URL}${path}` }));
}
