import { PolicyPage } from "@/components/editorial/PolicyPage";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata = pageMetadata({
  title: "গোপনীয়তা",
  description: "এই ওয়েবসাইট দর্শকের কোন তথ্য রাখে, আর কোন তথ্য রাখে না।",
  path: "/privacy/",
});

export default function PrivacyPage() {
  return <PolicyPage title="গোপনীয়তা" name="privacy" />;
}
