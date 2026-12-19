import { banners } from "@/data/resort";
import PageBanner from "@/components/PageBanner";
import { Why } from "@/components/Company";

const banner = banners.WhyChooseUsBanner;
export const metadata = { title: banner.headingPart1 };
export default function Page() {
  return (
    <>
      <PageBanner data={banner} />
      <Why />
    </>
  );
}
