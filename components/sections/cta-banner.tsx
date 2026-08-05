import { BUSINESS } from "@/lib/business";
import { Button } from "@/components/ui/button";
import { ImagePlaceholder } from "@/components/ui/image-placeholder";

export function CtaBanner() {
  return (
    <section className="relative overflow-hidden bg-ink text-white">
      <ImagePlaceholder
        label="Placeholder: vehículo en el taller"
        fill
        className="z-0 border-0 bg-ink text-white/25"
      />
      <div className="absolute inset-0 z-10 bg-gradient-to-l from-ink via-ink/70 to-transparent" />
      <div className="relative z-20 mx-auto max-w-[1440px] px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <div className="ml-auto flex max-w-xl flex-col gap-4 text-right">
          <h2 className="font-display text-3xl font-black uppercase leading-[1.05] sm:text-4xl">
            Reservá tu turno hoy
          </h2>
          <p className="text-sm text-white/80 sm:text-base">
            Contactanos por teléfono o email y coordinamos el mejor horario para tu vehículo, con
            la garantía de un servicio oficial y multimarca.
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
