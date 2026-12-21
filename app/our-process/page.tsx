import { PolicyPage } from "@/components/editorial/PolicyPage";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata = pageMetadata({
  title: "একটি ভিডিও যেভাবে তৈরি হয়",
  description: "বিষয় বেছে নেওয়া থেকে প্রকাশ পর্যন্ত House of Hikmah-এর কাজের সহজ পরিচয়।",
  path: "/our-process/",
});

export default function ProcessPage() {
  return <PolicyPage title="একটি ভিডিও যেভাবে তৈরি হয়" name="our-process" />;
}
