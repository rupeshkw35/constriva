import { banners } from "@/data/resort";
import PageBanner from "@/components/PageBanner";
import { Awards } from "@/components/Company";

const banner = banners.AwardsRecognitionBanner;
export const metadata = { title: banner.headingPart1 };
export default function Page() {
  return (
    <>
      <PageBanner data={banner} />
      <Awards />
    </>
  );
}
