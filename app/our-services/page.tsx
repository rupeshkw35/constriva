import { banners } from "@/data/resort";
import PageBanner from "@/components/PageBanner";
import Services from "@/components/Services";

const banner = banners.OurServicesBanner;
export const metadata = { title: banner.headingPart1 };
export default function Page() {
  return (
    <>
      <PageBanner data={banner} />
      <Services />
    </>
  );
}
