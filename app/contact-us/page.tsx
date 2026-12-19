import { banners } from "@/data/resort";
import PageBanner from "@/components/PageBanner";
import Contact from "@/components/Contact";

const banner = banners.ContactUsBanner;
export const metadata = { title: banner.headingPart1 };
export default function Page() {
  return (
    <>
      <PageBanner data={banner} />
      <Contact />
    </>
  );
}
