import { PolicyPage } from "@/components/editorial/PolicyPage";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata = pageMetadata({
  title: "সম্পাদকীয় মান",
  description: "House of Hikmah-এর সম্পাদকীয় অঙ্গীকার।",
  path: "/editorial-standards/",
});

export default function StandardsPage() {
  return <PolicyPage title="সম্পাদকীয় মান" name="editorial-standards" />;
}
