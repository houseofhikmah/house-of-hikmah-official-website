import Link from "next/link";
import { getSite } from "@/lib/content/load";

export function SiteFooter() {
  const site = getSite();

  return (
    <footer className="mt-auto border-t border-[var(--border)] bg-[var(--bg-secondary)]">
      <div className="wrap-wide grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="display text-2xl">{site.nameBn}</p>
          <p className="latin mt-1 text-sm tracking-[0.16em] text-[var(--text-muted)]">
            HOUSE OF HIKMAH
          </p>
          <p className="mt-3 max-w-md text-[var(--text-secondary)]">{site.missionBn}</p>
          <p className="mt-4 text-[var(--accent)]">{site.taglineBn}</p>
        </div>
        <div>
          <p className="mb-3 font-semibold">ঘুরে দেখুন</p>
          <ul className="space-y-2 text-[var(--text-secondary)]">
            <li><Link href="/explore/">ভিডিও</Link></li>
            <li><Link href="/series/">সিরিজ</Link></li>
            <li><Link href="/shorts/">সংক্ষিপ্ত ভিডিও</Link></li>
            <li><Link href="/library/">জ্ঞানভাণ্ডার</Link></li>
            <li><Link href="/studio/">স্টুডিও</Link></li>
          </ul>
        </div>
        <div>
          <p className="mb-3 font-semibold">সম্পাদনা ও নীতি</p>
          <ul className="space-y-2 text-[var(--text-secondary)]">
            <li><Link href="/our-process/">আমাদের প্রক্রিয়া</Link></li>
            <li><Link href="/editorial-standards/">সম্পাদকীয় মান</Link></li>
            <li><Link href="/corrections/">সংশোধন</Link></li>
            <li><Link href="/privacy/">গোপনীয়তা</Link></li>
            <li><Link href="/about/">আমাদের সম্পর্কে</Link></li>
            {site.youtubeChannelUrl ? (
              <li>
                <a href={site.youtubeChannelUrl} rel="noreferrer">
                  অফিসিয়াল YouTube চ্যানেল
                </a>
              </li>
            ) : null}
          </ul>
        </div>
      </div>
    </footer>
  );
}
