import Image from "next/image";
import Link from "next/link";
import { getSite } from "@/lib/content/load";
import { MobileNav } from "./MobileNav";
import { SearchLink } from "./SearchLink";

const links = [
  { href: "/", label: "হোম" },
  { href: "/explore/", label: "ভিডিও" },
  { href: "/series/", label: "সিরিজ" },
  { href: "/library/", label: "জ্ঞানভাণ্ডার" },
  { href: "/studio/", label: "আমাদের স্টুডিও" },
  { href: "/about/", label: "আমাদের সম্পর্কে" },
];

export function SiteHeader() {
  const site = getSite();

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border)] bg-[rgba(22,17,12,0.92)] backdrop-blur-md">
      <div className="wrap-wide flex h-[var(--header-h)] items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-3 no-underline">
          <Image
            src="/brand/hikmah-mark.webp"
            alt=""
            width={36}
            height={47}
            className="brand-mark"
          />
          <span className="leading-tight">
            <span className="display block text-[1.05rem]">{site.nameBn}</span>
            <span className="latin block text-[0.72rem] tracking-[0.16em] text-[var(--text-muted)]">
              HOUSE OF HIKMAH
            </span>
          </span>
        </Link>
        <nav aria-label="প্রধান নেভিগেশন" className="hidden items-center gap-5 lg:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-[0.98rem] text-[var(--text-secondary)] no-underline hover:text-[var(--text-primary)]"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <SearchLink />
          {site.youtubeChannelUrl ? (
            <a
              href={site.youtubeChannelUrl}
              className="hidden text-sm text-[var(--accent)] no-underline sm:inline"
              rel="noreferrer"
            >
              YouTube
            </a>
          ) : null}
          <MobileNav links={links} youtubeUrl={site.youtubeChannelUrl} />
        </div>
      </div>
    </header>
  );
}
