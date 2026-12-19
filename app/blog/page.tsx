import { banners } from "@/data/resort";
import PageBanner from "@/components/PageBanner";
import Blog from "@/components/Blog";

const banner = banners.BlogBanner;
export const metadata = { title: banner.headingPart1 };
export default function Page() {
  return (
    <>
      <PageBanner data={banner} />
      <Blog />
    </>
  );
}
