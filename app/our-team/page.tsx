import { banners } from "@/data/resort";
import PageBanner from "@/components/PageBanner";
import Team from "@/components/Team";

const banner = banners.OurTeamBanner;
export const metadata = { title: banner.headingPart1 };
export default function Page() {
  return (
    <>
      <PageBanner data={banner} />
      <Team />
    </>
  );
}
