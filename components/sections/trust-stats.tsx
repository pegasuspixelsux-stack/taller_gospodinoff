import { BUSINESS } from "@/lib/business";

const STATS = [
  { value: `${BUSINESS.yearsExperience}+`, label: "años de trayectoria" },
  { value: "3", label: "marcas oficiales/especializadas" },
  { value: "100%", label: "piezas originales y BlueChem" },
] as const;

export function TrustStats() {
  return (
    <section className="border-y border-line bg-steel-tint">
      <div className="mx-auto grid max-w-[1440px] gap-8 px-4 py-12 sm:grid-cols-3 sm:px-6 lg:px-8">
        {STATS.map((stat) => (
          <div key={stat.label} className="flex flex-col items-center gap-1 text-center">
            <span className="font-display text-4xl font-bold text-steel">{stat.value}</span>
            <span className="text-sm font-medium text-ink/70">{stat.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
