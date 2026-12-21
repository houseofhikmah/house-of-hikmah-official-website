import { PolicyPage } from "@/components/editorial/PolicyPage";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata = pageMetadata({
  title: "সংশোধন",
  description: "House of Hikmah-এর সংশোধন নীতি।",
  path: "/corrections/",
});

export default function CorrectionsPage() {
  return <PolicyPage title="সংশোধন" name="corrections" />;
}
