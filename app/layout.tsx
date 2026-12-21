import type { Metadata } from "next";
import {
  Newsreader,
  Noto_Naskh_Arabic,
  Noto_Sans_Bengali,
  Noto_Serif_Bengali,
} from "next/font/google";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { getSite } from "@/lib/content/load";
import "./globals.css";

const bengaliSans = Noto_Sans_Bengali({
  subsets: ["bengali"],
  variable: "--font-bn-sans",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const bengaliSerif = Noto_Serif_Bengali({
  subsets: ["bengali"],
  variable: "--font-bn-serif",
  display: "swap",
  weight: ["500", "600", "700"],
});

const arabic = Noto_Naskh_Arabic({
  subsets: ["arabic"],
  variable: "--font-arabic",
  display: "swap",
});

const latin = Newsreader({
  subsets: ["latin"],
  variable: "--font-latin",
  display: "swap",
});

const site = getSite();

export const metadata: Metadata = {
  title: {
    default: `${site.nameBn} — ${site.name}`,
    template: `%s — ${site.nameBn}`,
  },
  description: site.missionBn,
  metadataBase: site.productionDomain
    ? new URL(site.productionDomain)
    : undefined,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="bn"
      className={`${bengaliSans.variable} ${bengaliSerif.variable} ${arabic.variable} ${latin.variable}`}
    >
      <body>
        <a className="skip-link" href="#main">
          মূল বিষয়বস্তুতে যান
        </a>
        <div className="site-shell">
          <SiteHeader />
          <main id="main">{children}</main>
          <SiteFooter />
        </div>
      </body>
    </html>
  );
}
