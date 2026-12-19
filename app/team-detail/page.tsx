import { banners } from "@/data/resort";
import PageBanner from "@/components/PageBanner";
import { TeamDetail } from "@/components/Team";

const banner = banners.TeamDetailBanner;
export const metadata = { title: banner.headingPart1 };
export default function Page() {
  return (
    <>
      <PageBanner data={banner} />
      <TeamDetail />
    </>
  );
}
