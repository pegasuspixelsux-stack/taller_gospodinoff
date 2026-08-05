import Image from "next/image";
import { SectionHeading } from "@/components/ui/section-heading";

const MISSION_POINTS = [
  {
    label: "Misión",
    text: "Proveer atención de posventa de excelencia para vehículos Citroën, Renault y Nissan mediante un equipo comprometido que garantiza calidad, personalización y satisfacción en cada servicio.",
  },
  {
    label: "Visión",
    text: "Consolidarnos como el taller mecánico referente en la atención automotriz en el departamento de Maldonado y toda la zona este del país, fidelizando a nuestros clientes con la organización y las marcas que representamos.",
  },
] as const;

export function TeamHighlight() {
  return (
    <section className="bg-paper">
      <div className="grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-16">
        <div className="flex flex-col gap-8 py-16 pr-4 pl-4 sm:pr-6 sm:pl-6 lg:py-24 lg:pr-8 lg:pl-[max(2rem,calc((100vw-1440px)/2))]">
          <SectionHeading eyebrow="Hacia dónde vamos" title="Nuestra Misión y Visión" />
          <div className="flex flex-col gap-6">
            {MISSION_POINTS.map((point) => (
              <div key={point.label} className="flex flex-col gap-1">
                <h3 className="font-display text-sm font-bold uppercase tracking-wide text-steel">
                  {point.label}
                </h3>
                <p className="text-base text-ink/70">{point.text}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="relative aspect-[4/3] w-full">
          <Image
            src="/images/taller.jpg"
            alt="Bahías de trabajo del taller con vehículos en elevadores"
            fill
            className="object-cover object-center"
          />
        </div>
      </div>
    </section>
  );
}
