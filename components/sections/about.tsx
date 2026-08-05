import { BUSINESS } from "@/lib/business";
import { SectionHeading } from "@/components/ui/section-heading";
import { ImagePlaceholder } from "@/components/ui/image-placeholder";

export function About() {
  return (
    <section id="nosotros" className="mx-auto max-w-[1440px] px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <div className="grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-16">
        <ImagePlaceholder
          label="Placeholder: equipo del taller"
          aspectRatio="4/3"
          className="rounded-2xl border-line bg-line/40 text-ink/40"
        />
        <div className="flex flex-col gap-6">
          <SectionHeading
            eyebrow="Sobre nosotros"
            title={`${BUSINESS.yearsExperience}+ años cuidando autos en Punta del Este`}
            description={`${BUSINESS.name} es un taller ${BUSINESS.tagline.toLowerCase()} en ${BUSINESS.region}, con el respaldo oficial de Citroën y la especialización en Renault y Nissan.`}
          />
        </div>
      </div>
    </section>
  );
}
