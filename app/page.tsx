import { Hero } from "@/components/sections/hero";
import { About } from "@/components/sections/about";
import { CtaBanner } from "@/components/sections/cta-banner";
import { CtaBannerBeach } from "@/components/sections/cta-banner-beach";
import { CtaBannerParts } from "@/components/sections/cta-banner-parts";
import { CtaBannerShop } from "@/components/sections/cta-banner-shop";
import { CtaBannerStore } from "@/components/sections/cta-banner-store";
import { Contact } from "@/components/sections/contact";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <CtaBanner />
      <CtaBannerBeach />
      <CtaBannerParts />
      <CtaBannerShop />
      <CtaBannerStore />
      <Contact />
    </>
  );
}
