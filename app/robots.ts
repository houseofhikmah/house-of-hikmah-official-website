import type { MetadataRoute } from "next";
import { getSite } from "@/lib/content/load";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  const site = getSite();
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: site.productionDomain
      ? new URL("/sitemap.xml", site.productionDomain).toString()
      : undefined,
  };
}
