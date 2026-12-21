import { PolicyPage } from "@/components/editorial/PolicyPage";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata = pageMetadata({
  title: "আমাদের প্রক্রিয়া",
  description: "House of Hikmah-এর প্রকাশিত নির্মাণপ্রক্রিয়া ও সম্পাদকীয় অভিপ্রায়।",
  path: "/our-process/",
});

export default function ProcessPage() {
  return <PolicyPage title="আমাদের প্রক্রিয়া" name="our-process" />;
}
