import { banners } from "@/data/resort";
import PageBanner from "@/components/PageBanner";
import { ProjectDetail } from "@/components/Projects";

const banner = banners.ProjectsDetailBanner;
export const metadata = { title: banner.headingPart1 };
export default function Page() {
  return (
    <>
      <PageBanner data={banner} />
      <ProjectDetail />
    </>
  );
}
