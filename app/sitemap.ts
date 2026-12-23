import type { MetadataRoute } from "next";
import { siteMeta } from "@/lib/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://calvin.makes.fyi";
  const routes = ["/", "/developer/", "/studio/", "/craft/", "/templates/"];
  // Content-derived, not build time: a rebuild must not change every URL's
  // lastmod. Update content/site-meta.json when content actually changes.
  const lastModified = siteMeta.updatedAt
    ? new Date(`${siteMeta.updatedAt}T00:00:00.000Z`)
    : undefined;

  return routes.map((route) => ({
    url: `${base}${route}`,
    lastModified,
  }));
}

// Required under output:"export" (build-time check in Next 16).
export const dynamic = "force-static";
