"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useState } from "react";
import { Menu, X } from "lucide-react";

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(href);
}

export function MobileNav({
  links,
  youtubeUrl,
}: {
  links: { href: string; label: string }[];
  youtubeUrl: string | null;
}) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const pathname = usePathname();

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        className="inline-flex h-10 w-10 items-center justify-center"
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={open ? "মেনু বন্ধ করুন" : "মেনু খুলুন"}
        onClick={() => setOpen((value) => !value)}
      >
        {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
      </button>
      {open ? (
        <div id={panelId} className="mobile-nav-panel">
          <nav aria-label="মোবাইল নেভিগেশন" className="flex flex-col gap-4">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive(pathname, link.href) ? "page" : undefined}
                className="display text-2xl no-underline"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            {youtubeUrl ? (
              <a href={youtubeUrl} className="text-[var(--sand)]" rel="noreferrer">
                ইউটিউব চ্যানেল
              </a>
            ) : null}
          </nav>
        </div>
      ) : null}
    </div>
  );
}
