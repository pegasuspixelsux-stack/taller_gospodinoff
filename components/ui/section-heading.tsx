type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  tone?: "dark" | "light";
  className?: string;
};

const TONE_STYLES = {
  dark: { eyebrow: "text-steel", title: "text-ink", description: "text-ink/70" },
  light: { eyebrow: "text-steel-tint", title: "text-white", description: "text-white/70" },
} as const;

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  tone = "dark",
  className = "",
}: SectionHeadingProps) {
  const alignment =
    align === "center" ? "mx-auto items-center text-center" : "items-start text-left";
  const styles = TONE_STYLES[tone];

  return (
    <div className={`flex max-w-2xl flex-col gap-3 ${alignment} ${className}`}>
      {eyebrow ? (
        <span className={`text-sm font-semibold uppercase tracking-[0.2em] ${styles.eyebrow}`}>
          {eyebrow}
        </span>
      ) : null}
      <h2
        className={`font-display text-3xl font-black uppercase leading-[1.05] sm:text-4xl lg:text-5xl ${styles.title}`}
      >
        {title}
      </h2>
      {description ? (
        <p className={`text-base ${styles.description}`}>{description}</p>
      ) : null}
    </div>
  );
}
