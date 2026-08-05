import Image from "next/image";
import { BUSINESS } from "@/lib/business";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden bg-ink text-white">
      <Image
        src="/images/hero-fachada.png"
        alt="Fachada del taller Gospodinoff, mecánica integral multimarcas"
        fill
        priority
        className="object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/60 to-ink/30" />
      <div className="absolute inset-0 bg-gradient-to-b from-red-900/50 via-transparent to-transparent" />
      <div className="relative z-10 mx-auto flex max-w-[1440px] flex-col gap-6 px-4 py-24 sm:px-6 lg:px-8 lg:py-32">
        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-steel-tint">
          {BUSINESS.tagline} · {BUSINESS.yearsExperience}+ años en Maldonado
        </p>
        <h1 className="ml-auto max-w-3xl text-right font-display text-3xl font-bold uppercase leading-[1.05] sm:text-4xl lg:text-5xl">
          Servicio multimarcas
          <br />
          de confianza
        </h1>
        <p className="max-w-xl text-base text-white/80 sm:text-lg">
          {BUSINESS.statusLine.join(" · ")}
        </p>
        <div className="flex flex-wrap gap-4">
          <Button href={BUSINESS.phoneHref} variant="primary">
            Llamar al taller
          </Button>
          <Button href="#servicios" variant="outline-light">
            Ver servicios
          </Button>
        </div>
      </div>
    </section>
  );
}
