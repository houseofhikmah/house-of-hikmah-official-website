import Link from "next/link";
import { getSite } from "@/lib/content/load";

export function SiteFooter() {
  const site = getSite();

  return (
    <footer className="site-footer">
      <div className="wrap-wide site-footer-grid">
        <div className="footer-brand">
          <p className="display">{site.nameBn}</p>
          <p className="brand-lockup-en">House of Hikmah</p>
          <p className="footer-mission">{site.missionBn}</p>
          <p className="footer-tagline">{site.taglineBn}</p>
        </div>
        <div>
          <p className="footer-heading">ঘুরে দেখুন</p>
          <ul className="footer-list">
            <li><Link href="/explore/">ভিডিও</Link></li>
            <li><Link href="/series/">সিরিজ</Link></li>
            <li><Link href="/shorts/">সংক্ষিপ্ত ভিডিও</Link></li>
            <li><Link href="/library/">জ্ঞানভাণ্ডার</Link></li>
            <li><Link href="/studio/">স্টুডিও</Link></li>
          </ul>
        </div>
        <div>
          <p className="footer-heading">সম্পাদনা ও নীতি</p>
          <ul className="footer-list">
            <li><Link href="/our-process/">আমাদের প্রক্রিয়া</Link></li>
            <li><Link href="/editorial-standards/">সম্পাদকীয় মান</Link></li>
            <li><Link href="/corrections/">সংশোধন</Link></li>
            <li><Link href="/privacy/">গোপনীয়তা</Link></li>
            <li><Link href="/about/">আমাদের সম্পর্কে</Link></li>
            {site.youtubeChannelUrl ? (
              <li>
                <a href={site.youtubeChannelUrl} rel="noreferrer">
                  অফিসিয়াল ইউটিউব চ্যানেল
                </a>
              </li>
            ) : null}
          </ul>
        </div>
      </div>
    </footer>
  );
}
