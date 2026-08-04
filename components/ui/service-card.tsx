import { ImagePlaceholder } from "@/components/ui/image-placeholder";

type ServiceCardProps = {
  id?: string;
  title: string;
  description: string;
};

export function ServiceCard({ id, title, description }: ServiceCardProps) {
  return (
    <div
      id={id}
      className="flex flex-col gap-4 rounded-2xl border border-line bg-surface p-6 transition-shadow duration-200 hover:shadow-lg"
    >
      <ImagePlaceholder
        label={`Placeholder: icono ${title}`}
        aspectRatio="1/1"
        className="w-14 rounded-xl border-line bg-line/50 text-xs text-ink/50"
      />
      <h3 className="font-display text-xl font-bold text-ink">{title}</h3>
      <p className="text-sm text-ink/70">{description}</p>
    </div>
  );
}
