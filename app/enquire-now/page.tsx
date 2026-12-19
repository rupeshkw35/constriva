import { banners } from "@/data/resort";
import PageBanner from "@/components/PageBanner";
import { Enquiry } from "@/components/Contact";

const banner = banners.EnquireNowBanner;
export const metadata = { title: banner.headingPart1 };
export default function Page() {
  return (
    <>
      <PageBanner data={banner} />
      <Enquiry />
    </>
  );
}
