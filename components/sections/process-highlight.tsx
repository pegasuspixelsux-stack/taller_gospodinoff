import Image from "next/image";
import { SectionHeading } from "@/components/ui/section-heading";

export function ProcessHighlight() {
  return (
    <section className="bg-paper">
      <div className="grid gap-10 lg:grid-cols-[3fr_2fr] lg:items-center lg:gap-16">
        <div className="relative aspect-[4/3] w-full">
          <Image
            src="/images/parts.jpg"
            alt="Depósito de repuestos organizado por filas"
            fill
            className="object-cover"
          />
        </div>
        <div className="flex flex-col gap-6 py-16 pr-4 pl-4 sm:pr-6 sm:pl-6 lg:py-24 lg:pl-8 lg:pr-[max(2rem,calc((100vw-1440px)/2))]">
          <SectionHeading
            eyebrow="Nuestro proceso"
            title="Diagnóstico claro, sin sorpresas"
            description="Antes de intervenir, te mostramos qué encontramos y qué hace falta. Vos decidís con la información completa, sin trabajos ocultos ni cargos inesperados."
          />
        </div>
      </div>
    </section>
  );
}
