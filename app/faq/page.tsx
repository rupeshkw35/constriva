import { banners } from "@/data/resort";
import PageBanner from "@/components/PageBanner";
import FAQ from "@/components/FAQ";

const banner = banners.FaqBanner;
export const metadata = { title: banner.headingPart1 };
export default function Page() {
  return (
    <>
      <PageBanner data={banner} />
      <FAQ />
    </>
  );
}
