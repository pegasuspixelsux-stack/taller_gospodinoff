import Image from "next/image";
import { BUSINESS } from "@/lib/business";
import { Button } from "@/components/ui/button";

export function CtaBannerParts() {
  return (
    <section className="relative flex min-h-[80vh] items-center overflow-hidden bg-ink text-white">
      <Image
        src="/images/parts_section.png"
        alt="Depósito de repuestos del taller"
        fill
        className="object-cover object-center"
      />
      <div className="absolute inset-0 z-10 bg-gradient-to-r from-ink via-ink/70 to-transparent" />
      <div className="relative z-20 mx-auto w-full max-w-[1440px] px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <div className="mr-auto flex max-w-xl flex-col gap-4 text-left">
          <h2 className="font-display text-3xl font-black uppercase leading-[1.05] sm:text-4xl">
            Reservá tu turno hoy
          </h2>
          <p className="text-sm text-white/80 sm:text-base">
            Contactanos por teléfono o email y coordinamos el mejor horario para tu vehículo, con
            la garantía de un servicio oficial y multimarca.
          </p>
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
