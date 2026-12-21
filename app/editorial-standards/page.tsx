import { PolicyPage } from "@/components/editorial/PolicyPage";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata = pageMetadata({
  title: "আমাদের নীতিমালা",
  description: "সূত্র, সতর্কতা, সংশোধন এবং দর্শকের মতামত নিয়ে House of Hikmah-এর নীতি।",
  path: "/editorial-standards/",
});

export default function StandardsPage() {
  return <PolicyPage title="আমাদের নীতিমালা" name="editorial-standards" />;
}
