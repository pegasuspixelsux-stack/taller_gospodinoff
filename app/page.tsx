import { Hero } from "@/components/sections/hero";
import { QuickActions } from "@/components/sections/quick-actions";
import { BrandsStrip } from "@/components/sections/brands-strip";
import { ServicesIntro } from "@/components/sections/services-intro";

export default function Home() {
  return (
    <>
      <Hero />
      <QuickActions />
      <BrandsStrip />
      <section id="servicios" className="mx-auto max-w-6xl">
        <ServicesIntro />
      </section>
    </>
  );
}
