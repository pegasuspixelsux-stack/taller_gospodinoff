import Image from "next/image";
import { BUSINESS } from "@/lib/business";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section className="relative flex min-h-[80vh] items-start overflow-hidden bg-ink text-white">
      <Image
        src="/images/hero-fachada.png"
        alt="Fachada del taller Gospodinoff, mecánica integral multimarcas"
        fill
        priority
        className="object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-red-900 via-red-900/25 to-red-900/75" />
      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-col gap-6 px-4 pt-32 pb-16 sm:px-6 lg:px-8 lg:pt-40 lg:pb-20">
        <div className="ml-auto flex max-w-2xl flex-col gap-6 text-right">
          <h1 className="font-display text-3xl font-black uppercase leading-[1.05] sm:text-4xl lg:text-5xl">
            Tecnología
            <br />
            y respaldo especializado
            <br />
            en Punta del Este.
          </h1>
          <div className="flex flex-col gap-4 text-sm text-white/80 sm:text-base">
            <p>
              Con más de 25 años de trayectoria en Punta del Este, Taller Gospodinoff ofrece Servicio
              Oficial Citroën y atención especializada para Renault y Nissan con repuestos originales
              y tecnología BlueChem.
            </p>
            <p>
              Visítenos en Avda. Roosevelt parada 20 o comuníquese al 42271626 para asegurar un
              mantenimiento multimarca integral, diagnóstico preciso y cuidado experto para su
              vehículo.
            </p>
          </div>
          <div className="flex flex-wrap justify-end gap-4">
            <Button href={BUSINESS.phoneHref} variant="primary">
              Consúltenos
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
