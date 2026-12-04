import type { MetadataRoute } from "next";
import { site } from "@/lib/content";

// Site de uma página: só a home. Quando houver páginas de projeto, adicione-as aqui.
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: site.url, lastModified: new Date(), changeFrequency: "monthly", priority: 1 }];
}
