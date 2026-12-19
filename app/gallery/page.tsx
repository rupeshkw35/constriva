import { banners } from "@/data/resort";
import PageBanner from "@/components/PageBanner";
import Gallery from "@/components/Gallery";

const banner = banners.GalleryBanner;
export const metadata = { title: banner.headingPart1 };
export default function Page() {
  return (
    <>
      <PageBanner data={banner} />
      <Gallery />
    </>
  );
}
