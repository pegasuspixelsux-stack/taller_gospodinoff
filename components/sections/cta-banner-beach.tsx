import Image from "next/image";
import { BUSINESS } from "@/lib/business";
import { Button } from "@/components/ui/button";

export function CtaBannerBeach() {
  return (
    <section
      id="trayectoria"
      className="relative flex min-h-[80vh] items-center overflow-hidden bg-ink text-white"
    >
      <Image
        src="/images/beach_c3.png"
        alt="Vehículo en la costa de Punta del Este"
        fill
        className="object-cover object-center"
      />
      <div className="absolute inset-0 z-10 bg-gradient-to-l from-black to-transparent" />
      <div className="relative z-20 mx-auto w-full max-w-[1440px] px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <div className="ml-auto flex max-w-xl flex-col gap-4 text-right">
          <h2 className="font-display text-3xl font-black uppercase leading-[1.05] sm:text-4xl">
            25+ años cuidando autos en Punta del Este
          </h2>
          <p className="text-sm text-white/80 sm:text-base">
            Taller Gospodinoff es un taller multimarcas en Maldonado y la región este de Uruguay,
            con el respaldo oficial de Citroën y la especialización en Renault y Nissan.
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
