import Image from "next/image";
import { BUSINESS } from "@/lib/business";
import { Button } from "@/components/ui/button";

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

export function CtaBanner() {
  return (
    <section className="relative flex min-h-[80vh] items-center overflow-hidden bg-ink text-white">
      <Image
        src="/images/c3-right.png"
        alt="Vehículo en la calle bajo la lluvia"
        fill
        className="object-cover object-center"
      />
      <div className="absolute inset-0 z-10 bg-gradient-to-r from-ink via-ink/70 to-transparent" />
      <div className="relative z-20 mx-auto w-full max-w-[1440px] px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <div className="mr-auto flex max-w-xl flex-col gap-6 text-left">
          <span className="text-sm font-semibold uppercase tracking-[0.2em] text-steel-tint">
            Qué ofrecemos
          </span>
          <h2 className="font-display text-3xl font-black uppercase leading-[1.05] sm:text-4xl">
            Nuestros Servicios y Productos
          </h2>

          <div className="flex flex-col gap-2">
            <h3 className="font-display text-sm font-bold uppercase tracking-wide text-steel-tint">
              Servicios Principales
            </h3>
            <ul className="flex flex-col gap-1 text-sm text-white/80 sm:text-base">
              {MAIN_SERVICES.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-2">
            <h3 className="font-display text-sm font-bold uppercase tracking-wide text-steel-tint">
              Productos Destacados
            </h3>
            <ul className="flex flex-col gap-1 text-sm text-white/80 sm:text-base">
              {FEATURED_PRODUCTS.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="flex justify-start">
            <Button href={BUSINESS.phoneHref} variant="primary">
              Consúltenos
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
