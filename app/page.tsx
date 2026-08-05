import { Hero } from "@/components/sections/hero";
import { CtaBanner } from "@/components/sections/cta-banner";
import { CtaBannerBeach } from "@/components/sections/cta-banner-beach";
import { CtaBannerParts } from "@/components/sections/cta-banner-parts";
import { CtaBannerShop } from "@/components/sections/cta-banner-shop";
import { CtaBannerStore } from "@/components/sections/cta-banner-store";
import { CtaBannerBaic } from "@/components/sections/cta-banner-baic";
import { Contact } from "@/components/sections/contact";

export default function Home() {
  return (
    <>
      <Hero />
      <CtaBannerBeach />
      <CtaBanner />
      <CtaBannerParts />
      <CtaBannerShop />
      <CtaBannerStore />
      <CtaBannerBaic />
      <Contact />
    </>
  );
}
