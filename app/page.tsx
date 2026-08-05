import { Hero } from "@/components/sections/hero";
import { WorkshopHighlight } from "@/components/sections/workshop-highlight";
import { TeamHighlight } from "@/components/sections/team-highlight";
import { ProcessHighlight } from "@/components/sections/process-highlight";
import { BrandsStrip } from "@/components/sections/brands-strip";
import { ServicesIntro } from "@/components/sections/services-intro";
import { ServicesGrid } from "@/components/sections/services-grid";
import { PartsProducts } from "@/components/sections/parts-products";
import { QualityPolicy } from "@/components/sections/quality-policy";
import { TrustStats } from "@/components/sections/trust-stats";
import { About } from "@/components/sections/about";
import { CtaBanner } from "@/components/sections/cta-banner";
import { Contact } from "@/components/sections/contact";

export default function Home() {
  return (
    <>
      <Hero />
      <WorkshopHighlight />
      <TeamHighlight />
      <ProcessHighlight />
      <section id="servicios">
        <ServicesIntro />
        <ServicesGrid />
      </section>
      <PartsProducts />
      <QualityPolicy />
      <BrandsStrip />
      <TrustStats />
      <About />
      <CtaBanner />
      <Contact />
    </>
  );
}
