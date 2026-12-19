import { banners } from "@/data/resort";
import PageBanner from "@/components/PageBanner";
import { Privacy } from "@/components/FAQ";

const banner = banners.PrivacyPolicyBanner;
export const metadata = { title: banner.headingPart1 };
export default function Page() {
  return (
    <>
      <PageBanner data={banner} />
      <Privacy />
    </>
  );
}
