import Image from "next/image";
import { SectionHeading } from "@/components/ui/section-heading";

export function TeamHighlight() {
  return (
    <section className="bg-paper">
      <div className="grid gap-10 lg:grid-cols-[2fr_3fr] lg:items-center lg:gap-16">
        <div className="flex flex-col gap-6 py-16 pr-4 pl-4 sm:pr-6 sm:pl-6 lg:py-24 lg:pr-8 lg:pl-[max(2rem,calc((100vw-1440px)/2))]">
          <SectionHeading
            eyebrow="Nuestro equipo"
            title="Especialistas capacitados en cada marca"
            description="Técnicos formados en Citroën, Renault y Nissan, con actualización constante en diagnóstico electrónico y en las técnicas propias de cada fabricante."
          />
        </div>
        <div className="relative aspect-[4/3] w-full">
          <Image
            src="/images/taller.jpg"
            alt="Bahías de trabajo del taller con vehículos en elevadores"
            fill
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
