import { PolicyPage } from "@/components/editorial/PolicyPage";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata = pageMetadata({
  title: "আমাদের সম্পর্কে",
  description: "জানার আগ্রহ থেকেই House of Hikmah-এর যাত্রা।",
  path: "/about/",
});

export default function AboutPage() {
  return <PolicyPage title="আমাদের সম্পর্কে" name="about" />;
}
