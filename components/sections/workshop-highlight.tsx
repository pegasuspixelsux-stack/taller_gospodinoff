import Image from "next/image";
import { SectionHeading } from "@/components/ui/section-heading";

const ABOUT_POINTS = [
  {
    label: "Trayectoria",
    text: "Más de 25 años operando en la zona de Maldonado y la zona Este del país.",
  },
  {
    label: "Enfoque de Servicio",
    text: "Servicio oficial de la marca Citroën, además de brindar atención especializada para Renault y Nissan, cubriendo también todas las demás marcas del mercado.",
  },
  {
    label: "Filosofía de Atención",
    text: "Un equipo competente y comprometido que ofrece un servicio de calidad personalizado, adaptado a las necesidades y expectativas de cada cliente bajo los requisitos de las marcas.",
  },
] as const;

export function WorkshopHighlight() {
  return (
    <section className="bg-paper">
      <div className="grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-16">
        <div className="relative aspect-[4/3] w-full">
          <Image
            src="/images/showroom.jpg"
            alt="Exhibidor de lubricantes y repuestos en el showroom del taller"
            fill
            className="object-cover object-center"
          />
        </div>
        <div className="flex flex-col gap-8 py-16 pr-4 pl-4 sm:pr-6 sm:pl-6 lg:py-24 lg:pl-8 lg:pr-[max(2rem,calc((100vw-1440px)/2))]">
          <SectionHeading eyebrow="Quiénes somos" title="Acerca de Nosotros" />
          <div className="flex flex-col gap-6">
            {ABOUT_POINTS.map((point) => (
              <div key={point.label} className="flex flex-col gap-1">
                <h3 className="font-display text-sm font-bold uppercase tracking-wide text-steel">
                  {point.label}
                </h3>
                <p className="text-base text-ink/70">{point.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
