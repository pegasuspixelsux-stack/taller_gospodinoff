import Image from "next/image";
import { BUSINESS } from "@/lib/business";
import { Button } from "@/components/ui/button";

export function CtaBannerParts() {
  return (
    <section
      id="repuestos"
      className="relative flex min-h-[80vh] items-center overflow-hidden bg-ink text-white"
    >
      <Image
        src="/images/parts_section.png"
        alt="Depósito de repuestos del taller"
        fill
        className="object-cover object-center"
      />
      <div className="absolute inset-0 z-10 bg-gradient-to-l from-black to-transparent" />
      <div className="relative z-20 mx-auto w-full max-w-[1440px] px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <div className="ml-auto flex max-w-xl flex-col gap-4 text-right">
          <span className="text-sm font-semibold uppercase tracking-[0.2em] text-steel-tint">
            Repuestos y productos
          </span>
          <h2 className="font-display text-3xl font-black uppercase leading-[1.05] sm:text-4xl">
            Piezas originales y tecnología alemana BlueChem
          </h2>
          <p className="text-sm text-white/80 sm:text-base">
            Usamos repuestos y accesorios originales, junto a productos BlueChem de tecnología
            alemana para proteger el motor y recuperar potencia.
          </p>
          <p className="text-sm text-white/80 sm:text-base">
            Cada intervención respeta los estándares del fabricante, sin resignar la
            flexibilidad de un taller multimarcas.
          </p>
          <div className="flex justify-end">
            <Button href={BUSINESS.phoneHref} variant="primary">
              Consúltenos
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
