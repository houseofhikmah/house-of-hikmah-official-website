import { PolicyPage } from "@/components/editorial/PolicyPage";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata = pageMetadata({
  title: "আমাদের সম্পর্কে",
  description: "House of Hikmah সম্পর্কে যাচাইকৃত পরিচিতি।",
  path: "/about/",
});

export default function AboutPage() {
  return <PolicyPage title="আমাদের সম্পর্কে" name="about" />;
}
