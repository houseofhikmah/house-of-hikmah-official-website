import { PolicyPage } from "@/components/editorial/PolicyPage";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata = pageMetadata({
  title: "গোপনীয়তা",
  description: "House of Hikmah ওয়েবসাইটের গোপনীয়তা নীতি।",
  path: "/privacy/",
});

export default function PrivacyPage() {
  return <PolicyPage title="গোপনীয়তা" name="privacy" />;
}
