import type { Metadata } from "next";
import { getSite } from "../content/load";
import { displayTitle } from "../format";

export function absoluteUrl(pathname: string) {
  const site = getSite();
  if (!site.productionDomain) return undefined;
  return new URL(pathname, site.productionDomain).toString();
}

export function pageMetadata({
  title,
  description,
  path,
  image,
}: {
  title: string;
  description: string;
  path: string;
  image?: string | null;
}): Metadata {
  const canonical = absoluteUrl(path);
  const ogImage = image ?? "/brand/hikmah-mark.png";
  const cleanTitle = displayTitle(title);
  return {
    title: cleanTitle,
    description,
    alternates: canonical ? { canonical } : undefined,
    openGraph: {
      title: cleanTitle,
      description,
      locale: "bn_BD",
      type: "website",
      url: canonical,
      images: [{ url: ogImage }],
    },
  };
}
