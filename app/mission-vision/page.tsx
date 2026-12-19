import { banners } from "@/data/resort";
import PageBanner from "@/components/PageBanner";
import { Mission } from "@/components/Company";
import Reviews from "@/components/Reviews";

const banner = banners.MissionVisionBanner;
export const metadata = { title: banner.headingPart1 };
export default function Page() {
  return (
    <>
      <PageBanner data={banner} />
      <Mission />
      <Reviews />
    </>
  );
}
