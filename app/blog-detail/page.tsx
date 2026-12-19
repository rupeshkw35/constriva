import { banners } from "@/data/resort";
import PageBanner from "@/components/PageBanner";
import { Article } from "@/components/Blog";

const banner = banners.BlogDetailBanner;
export const metadata = { title: banner.headingPart1 };
export default function Page() {
  return (
    <>
      <PageBanner data={banner} />
      <Article />
    </>
  );
}
