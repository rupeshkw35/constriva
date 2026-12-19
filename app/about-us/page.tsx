import { banners } from "@/data/resort";
import PageBanner from "@/components/PageBanner";
import About, { Brands, Process } from "@/components/About";
import Reviews from "@/components/Reviews";

const banner = banners.AboutUsBanner;
export const metadata = { title: banner.headingPart1 };
export default function Page() {
  return (
    <>
      <PageBanner data={banner} />
      <About />
      <Brands />
      <Process />
      <Reviews />
    </>
  );
}
