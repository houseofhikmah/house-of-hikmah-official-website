import { PolicyPage } from "@/components/editorial/PolicyPage";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata = pageMetadata({
  title: "ভুল পেলে জানাবেন",
  description: "কোনো ভুল নজরে এলে কীভাবে জানাবেন, এবং সংশোধন কীভাবে দেখানো হয়।",
  path: "/corrections/",
});

export default function CorrectionsPage() {
  return <PolicyPage title="ভুল পেলে জানাবেন" name="corrections" />;
}
