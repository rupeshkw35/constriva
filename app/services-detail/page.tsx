import { banners } from "@/data/resort";
import PageBanner from "@/components/PageBanner";
import { ServiceDetail } from "@/components/Services";

const banner = banners.ServicesDetailBanner;
export const metadata = { title: banner.headingPart1 };
export default function Page() {
  return (
    <>
      <PageBanner data={banner} />
      <ServiceDetail />
    </>
  );
}
