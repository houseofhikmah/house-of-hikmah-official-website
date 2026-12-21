import Link from "next/link";
import { Search } from "lucide-react";

export function SearchLink() {
  return (
    <Link
      href="/explore/"
      className="inline-flex h-10 w-10 items-center justify-center text-[var(--text-secondary)]"
      aria-label="ভিডিও খুঁজুন"
    >
      <Search size={18} aria-hidden="true" />
    </Link>
  );
}
