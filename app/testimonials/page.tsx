import { banners } from "@/data/resort";
import PageBanner from "@/components/PageBanner";
import Reviews from "@/components/Reviews";

const banner = banners.TestimonialsBanner;
export const metadata = { title: banner.headingPart1 };
export default function Page() {
  return (
    <>
      <PageBanner data={banner} />
      <Reviews />
    </>
  );
}
