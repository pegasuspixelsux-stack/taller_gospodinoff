import { ImagePlaceholder } from "@/components/ui/image-placeholder";

export function PhotoBanner() {
  return (
    <section className="relative h-[50vh] min-h-80 w-full overflow-hidden">
      <ImagePlaceholder label="Placeholder: foto del taller" fill className="border-0" />
    </section>
  );
}
