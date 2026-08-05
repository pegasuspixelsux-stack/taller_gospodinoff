import { Hero } from "@/components/sections/hero";
import { WorkshopHighlight } from "@/components/sections/workshop-highlight";
import { TeamHighlight } from "@/components/sections/team-highlight";
import { ProcessHighlight } from "@/components/sections/process-highlight";
import { BrandsStrip } from "@/components/sections/brands-strip";
import { ServicesIntro } from "@/components/sections/services-intro";
import { PhotoBanner } from "@/components/sections/photo-banner";
import { PartsProducts } from "@/components/sections/parts-products";
import { QualityPolicy } from "@/components/sections/quality-policy";
import { About } from "@/components/sections/about";
import { CtaBanner } from "@/components/sections/cta-banner";
import { CtaBannerBeach } from "@/components/sections/cta-banner-beach";
import { CtaBannerParts } from "@/components/sections/cta-banner-parts";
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
      </section>
      <PhotoBanner />
      <PartsProducts />
      <QualityPolicy />
      <BrandsStrip />
      <About />
      <CtaBanner />
      <CtaBannerBeach />
      <CtaBannerParts />
      <Contact />
    </>
  );
}
