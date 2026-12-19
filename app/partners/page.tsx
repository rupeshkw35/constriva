import { banners } from "@/data/resort";
import PageBanner from "@/components/PageBanner";
import { Partners } from "@/components/Company";

const banner = banners.PartnersBanner;
export const metadata = { title: banner.headingPart1 };
export default function Page() {
  return (
    <>
      <PageBanner data={banner} />
      <Partners />
    </>
  );
}
