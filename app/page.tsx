import { Hero } from "@/components/sections/hero";
import { QuickActions } from "@/components/sections/quick-actions";
import { BrandsStrip } from "@/components/sections/brands-strip";
import { ServicesIntro } from "@/components/sections/services-intro";
import { ServicesGrid } from "@/components/sections/services-grid";
import { PartsProducts } from "@/components/sections/parts-products";
import { QualityPolicy } from "@/components/sections/quality-policy";
import { TrustStats } from "@/components/sections/trust-stats";
import { About } from "@/components/sections/about";
import { Contact } from "@/components/sections/contact";

export default function Home() {
  return (
    <>
      <Hero />
      <QuickActions />
      <BrandsStrip />
      <section id="servicios" className="mx-auto max-w-[1440px]">
        <ServicesIntro />
        <ServicesGrid />
      </section>
      <PartsProducts />
      <QualityPolicy />
      <TrustStats />
      <About />
      <Contact />
    </>
  );
}
