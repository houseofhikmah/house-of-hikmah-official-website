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
          <p className="footer-heading">দেখুন ও পড়ুন</p>
          <ul className="footer-list">
            <li><Link href="/explore/">ভিডিও</Link></li>
            <li><Link href="/series/">সিরিজ</Link></li>
            <li><Link href="/shorts/">এক মিনিটের শিক্ষা</Link></li>
            <li><Link href="/library/">পড়ার জায়গা</Link></li>
            <li><Link href="/studio/">নির্মাণের নেপথ্যে</Link></li>
          </ul>
        </div>
        <div>
          <p className="footer-heading">আমাদের নীতিমালা</p>
          <ul className="footer-list">
            <li><Link href="/our-process/">যেভাবে আমরা কাজ করি</Link></li>
            <li><Link href="/editorial-standards/">আমাদের নীতিমালা</Link></li>
            <li><Link href="/corrections/">ভুল পেলে জানাবেন</Link></li>
            <li><Link href="/privacy/">গোপনীয়তা</Link></li>
            <li><Link href="/about/">আমাদের সম্পর্কে</Link></li>
            {site.youtubeChannelUrl ? (
              <li>
                <a href={site.youtubeChannelUrl} rel="noreferrer">
                  ইউটিউব চ্যানেল
                </a>
              </li>
            ) : null}
          </ul>
        </div>
      </div>
    </footer>
  );
}
