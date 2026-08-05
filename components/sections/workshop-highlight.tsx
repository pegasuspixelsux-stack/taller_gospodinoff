import Image from "next/image";
import { BUSINESS } from "@/lib/business";
import { SectionHeading } from "@/components/ui/section-heading";

export function WorkshopHighlight() {
  return (
    <section className="bg-paper">
      <div className="grid gap-10 lg:grid-cols-[3fr_2fr] lg:items-center lg:gap-16">
        <div className="relative aspect-[4/3] w-full">
          <Image
            src="/images/showroom.jpg"
            alt="Exhibidor de lubricantes y repuestos en el showroom del taller"
            fill
            className="object-cover"
          />
        </div>
        <div className="flex flex-col gap-6 py-16 pr-4 pl-4 sm:pr-6 sm:pl-6 lg:py-24 lg:pl-8 lg:pr-[max(2rem,calc((100vw-1440px)/2))]">
          <SectionHeading
            eyebrow="Nuestras instalaciones"
            title="Un taller pensado para tu tranquilidad"
            description={`Equipamiento de diagnóstico actualizado, personal capacitado y un espacio de trabajo ordenado en ${BUSINESS.address}, para que sigas de cerca cada intervención sobre tu vehículo.`}
          />
        </div>
      </div>
    </section>
  );
}
