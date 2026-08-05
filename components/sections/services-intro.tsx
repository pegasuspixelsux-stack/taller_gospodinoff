import { BUSINESS } from "@/lib/business";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { ImagePlaceholder } from "@/components/ui/image-placeholder";

export function ServicesIntro() {
  return (
    <div className="grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-16">
      <div className="flex flex-col gap-6 py-16 pr-4 pl-4 sm:pr-6 sm:pl-6 lg:py-24 lg:pr-8 lg:pl-[max(2rem,calc((100vw-1440px)/2))]">
        <SectionHeading
          eyebrow="Nuestros servicios"
          title="Servicio oficial y especializado, para todas las marcas"
          description={`Con ${BUSINESS.yearsExperience}+ años de trayectoria en ${BUSINESS.region}, combinamos el respaldo de marca con la flexibilidad de un taller multimarcas.`}
        />
        <div className="flex flex-wrap gap-4">
          <Button href="#diagnostico" variant="primary">
            Ver diagnóstico
          </Button>
          <Button href="#contacto" variant="outline">
            Solicitar turno
          </Button>
        </div>
      </div>
      <ImagePlaceholder
        label="Placeholder: mecánico trabajando"
        aspectRatio="4/3"
        className="w-full border-line bg-line/40 text-ink/40"
      />
    </div>
  );
}
