import Image from "next/image";
import { SectionHeading } from "@/components/ui/section-heading";

const QUALITY_PILLARS = [
  {
    label: "Ética y Responsabilidad",
    text: "Gestión transparente, honesta y en estricto cumplimiento de los requisitos aplicables.",
  },
  {
    label: "Repuestos Originales",
    text: "Utilización exclusiva de repuestos y accesorios originales respaldados por garantía, junto a mano de obra altamente especializada.",
  },
  {
    label: "Mejora Continua",
    text: "Identificación e implementación constante de acciones para optimizar la gestión del taller.",
  },
  {
    label: "Talento Humano",
    text: "Fomento de un ambiente de trabajo basado en el respeto, la confianza y la capacitación permanente del equipo.",
  },
  {
    label: "Estándares de Marca",
    text: "Estricto apego a la imagen y los estándares de calidad definidos por los fabricantes.",
  },
] as const;

export function ProcessHighlight() {
  return (
    <section className="bg-paper">
      <div className="grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-16">
        <div className="relative aspect-[4/3] w-full">
          <Image
            src="/images/parts.jpg"
            alt="Depósito de repuestos organizado por filas"
            fill
            className="object-cover object-center"
          />
        </div>
        <div className="flex flex-col gap-8 py-16 pr-4 pl-4 sm:pr-6 sm:pl-6 lg:py-24 lg:pl-8 lg:pr-[max(2rem,calc((100vw-1440px)/2))]">
          <SectionHeading
            eyebrow="Nuestro compromiso"
            title="Política de Calidad y Compromiso"
            description="La dirección de Taller Gospodinoff fundamenta su gestión en los siguientes pilares:"
          />
          <div className="flex flex-col gap-6">
            {QUALITY_PILLARS.map((pillar) => (
              <div key={pillar.label} className="flex flex-col gap-1">
                <h3 className="font-display text-sm font-bold uppercase tracking-wide text-steel">
                  {pillar.label}
                </h3>
                <p className="text-base text-ink/70">{pillar.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
