import Image from "next/image";
import Link from "next/link";
import { getSite } from "@/lib/content/load";
import { MobileNav } from "./MobileNav";
import { NavLinks } from "./NavLinks";
import { SearchLink } from "./SearchLink";

const links = [
  { href: "/", label: "হোম" },
  { href: "/explore/", label: "ভিডিও" },
  { href: "/series/", label: "সিরিজ" },
  { href: "/library/", label: "পড়ার জায়গা" },
  { href: "/studio/", label: "নির্মাণের নেপথ্যে" },
  { href: "/about/", label: "আমাদের সম্পর্কে" },
];

export function SiteHeader() {
  const site = getSite();

  return (
    <header className="site-header">
      <div className="wrap-wide site-header-inner">
        <Link href="/" className="brand-lockup">
          <Image
            src="/brand/hikmah-symbol.webp"
            alt=""
            width={72}
            height={66}
            className="brand-mark"
          />
          <span className="brand-lockup-text">
            <span className="brand-lockup-bn">{site.nameBn}</span>
            <span className="brand-lockup-en">House of Hikmah</span>
          </span>
        </Link>
        <NavLinks links={links} />
        <div className="flex items-center gap-2">
          <SearchLink />
          {site.youtubeChannelUrl ? (
            <a href={site.youtubeChannelUrl} className="header-youtube" rel="noreferrer">
              ইউটিউব
            </a>
          ) : null}
          <MobileNav links={links} youtubeUrl={site.youtubeChannelUrl} />
        </div>
      </div>
    </header>
  );
}
