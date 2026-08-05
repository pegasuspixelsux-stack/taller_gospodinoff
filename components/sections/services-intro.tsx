import { SectionHeading } from "@/components/ui/section-heading";
import { ImagePlaceholder } from "@/components/ui/image-placeholder";

const MAIN_SERVICES = [
  "Diagnósticos computarizados",
  "Sintonización de vehículos",
  "Autolavado",
  "Atención integral de posventa",
] as const;

const FEATURED_PRODUCTS = [
  "Amplio stock de repuestos originales para Citroën, Nissan y Renault.",
  "Línea de productos BlueChem con tecnología alemana para mayor protección y potencia del motor.",
] as const;

export function ServicesIntro() {
  return (
    <div className="grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-16">
      <div className="flex flex-col gap-8 py-16 pr-4 pl-4 sm:pr-6 sm:pl-6 lg:py-24 lg:pr-8 lg:pl-[max(2rem,calc((100vw-1440px)/2))]">
        <SectionHeading eyebrow="Qué ofrecemos" title="Nuestros Servicios y Productos" />

        <div className="flex flex-col gap-2">
          <h3 className="font-display text-sm font-bold uppercase tracking-wide text-steel">
            Servicios Principales
          </h3>
          <ul className="flex flex-col gap-1 text-base text-ink/70">
            {MAIN_SERVICES.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col gap-2">
          <h3 className="font-display text-sm font-bold uppercase tracking-wide text-steel">
            Productos Destacados
          </h3>
          <ul className="flex flex-col gap-1 text-base text-ink/70">
            {FEATURED_PRODUCTS.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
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
