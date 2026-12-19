import { banners } from "@/data/resort";
import PageBanner from "@/components/PageBanner";
import Projects from "@/components/Projects";

const banner = banners.ProjectsBanner;
export const metadata = { title: banner.headingPart1 };
export default function Page() {
  return (
    <>
      <PageBanner data={banner} />
      <Projects />
    </>
  );
}
