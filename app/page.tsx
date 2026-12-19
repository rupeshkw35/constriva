import Hero from "@/components/Hero";
import About, { Brands, Process } from "@/components/About";
import Showcase from "@/components/Showcase";
import Projects from "@/components/Projects";
import Reviews from "@/components/Reviews";
import Blog from "@/components/Blog";
export default function Home() {
  return (
    <>
      <Hero />
      <Brands />
      <About home />
      <Process />
      <Showcase />
      <Projects home />
      <Reviews />
      <Blog home />
    </>
  );
}
