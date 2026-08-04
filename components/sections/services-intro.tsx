import { BUSINESS } from "@/lib/business";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { ImagePlaceholder } from "@/components/ui/image-placeholder";

export function ServicesIntro() {
  return (
    <div className="grid gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:items-center lg:gap-16 lg:px-0 lg:py-24">
      <div className="flex flex-col gap-6">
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
        className="rounded-2xl border-line bg-line/40 text-ink/40"
      />
    </div>
  );
}
