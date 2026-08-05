import { BUSINESS } from "@/lib/business";
import { ImagePlaceholder } from "@/components/ui/image-placeholder";

const BRANDS = ["Citroën", "Renault", "Nissan"] as const;

export function BrandsStrip() {
  return (
    <section className="border-b border-line bg-paper py-10">
      <div className="mx-auto flex max-w-[1440px] flex-col items-center gap-6 px-4 sm:px-6 lg:px-8">
        <p className="text-center text-sm font-semibold uppercase tracking-[0.2em] text-ink/60">
          {BUSINESS.statusLine.join(" · ")}
        </p>
        <div className="flex flex-wrap items-center justify-center gap-6">
          {BRANDS.map((brand) => (
            <ImagePlaceholder
              key={brand}
              label={`Placeholder: logo ${brand}`}
              aspectRatio="3/1"
              className="w-32 rounded-lg border-line bg-line/40 text-xs text-ink/50"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
