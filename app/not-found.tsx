import Link from "next/link";

export default function NotFound() {
  return (
    <div className="wrap py-24">
      <h1 className="display text-4xl">পাতাটি পাওয়া যায়নি</h1>
      <p className="mt-4 max-w-lg text-[var(--text-secondary)]">
        এই ঠিকানায় কোনো প্রকাশিত পাতা নেই। হোমপেজ বা ভিডিও তালিকায় ফিরে যেতে পারেন।
      </p>
      <div className="mt-8 flex gap-3">
        <Link href="/" className="btn btn-primary">
          হোমে ফিরুন
        </Link>
        <Link href="/explore/" className="btn btn-ghost">
          ভিডিও দেখুন
        </Link>
      </div>
    </div>
  );
}
