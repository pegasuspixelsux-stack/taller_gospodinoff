type ImagePlaceholderProps = {
  label: string;
  aspectRatio?: string;
  fill?: boolean;
  className?: string;
};

export function ImagePlaceholder({
  label,
  aspectRatio = "16/9",
  fill = false,
  className = "",
}: ImagePlaceholderProps) {
  const sizing = fill ? "absolute inset-0 h-full w-full" : "";

  return (
    <div
      role="img"
      aria-label={label}
      className={`flex items-center justify-center border text-center text-sm font-medium ${sizing} ${className}`}
      style={fill ? undefined : { aspectRatio }}
    >
      <span className="px-4">{label}</span>
    </div>
  );
}
