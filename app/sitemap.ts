import type { MetadataRoute } from "next";
import { SITE_URL, UPDATED, photos } from "./content";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE_URL,
      lastModified: UPDATED,
      images: Object.values(photos).map((p) => `${SITE_URL}/fotos/${p.file}-${p.widths[p.widths.length - 1]}.webp`),
    },
  ];
}
