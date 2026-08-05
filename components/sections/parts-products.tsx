import { SectionHeading } from "@/components/ui/section-heading";
import { ImagePlaceholder } from "@/components/ui/image-placeholder";

export function PartsProducts() {
  return (
    <section className="bg-charcoal text-white">
      <div className="grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-16">
        <ImagePlaceholder
          label="Placeholder: productos BlueChem y repuestos originales"
          aspectRatio="4/3"
          className="order-last w-full border-white/10 bg-white/5 text-white/40 lg:order-first"
        />
        <div className="flex flex-col gap-6 py-16 pr-4 pl-4 sm:pr-6 sm:pl-6 lg:py-24 lg:pl-8 lg:pr-[max(2rem,calc((100vw-1440px)/2))]">
          <SectionHeading
            eyebrow="Repuestos y productos"
            title="Piezas originales y tecnología alemana BlueChem"
            description="Usamos repuestos y accesorios originales, junto a productos BlueChem de tecnología alemana para proteger el motor y recuperar potencia."
            tone="light"
          />
          <p className="max-w-md text-sm text-white/70">
            Cada intervención respeta los estándares del fabricante, sin resignar la
            flexibilidad de un taller multimarcas.
          </p>
        </div>
      </div>
    </section>
  );
}
