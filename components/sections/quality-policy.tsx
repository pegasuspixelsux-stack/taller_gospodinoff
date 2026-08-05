import { SectionHeading } from "@/components/ui/section-heading";

const PILLARS = [
  {
    title: "Misión",
    description:
      "Brindar un servicio mecánico confiable y transparente, con el respaldo oficial de las marcas que representamos y atención cercana para cada cliente.",
  },
  {
    title: "Visión",
    description:
      "Ser el taller multimarcas de referencia en Maldonado y la región este, reconocido por su compromiso ético y su equipo especializado.",
  },
  {
    title: "Política de calidad",
    description:
      "Trabajar siempre según los estándares del fabricante, con personal capacitado y piezas originales, revisando cada servicio antes de la entrega.",
  },
] as const;

export function QualityPolicy() {
  return (
    <section className="mx-auto max-w-[1440px] px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <SectionHeading
        eyebrow="Compromiso"
        title="Misión, visión y política de calidad"
        align="center"
      />
      <div className="mt-12 grid gap-8 sm:grid-cols-3">
        {PILLARS.map((pillar) => (
          <div
            key={pillar.title}
            className="flex flex-col gap-3 rounded-2xl border border-line bg-surface p-6"
          >
            <h3 className="font-display text-lg font-bold uppercase text-ink">{pillar.title}</h3>
            <p className="text-sm text-ink/70">{pillar.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
