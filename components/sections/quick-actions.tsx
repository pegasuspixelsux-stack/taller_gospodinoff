import { QUICK_ACTIONS } from "@/lib/business";

export function QuickActions() {
  return (
    <section className="hidden border-b border-line bg-charcoal text-white lg:block">
      <div className="mx-auto grid max-w-6xl divide-y divide-white/10 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
        {QUICK_ACTIONS.map((action) => (
          <a
            key={action.label}
            href={action.href}
            className="flex flex-col gap-1 px-6 py-5 text-center transition-colors hover:bg-white/5 sm:text-left"
          >
            <span className="text-sm font-semibold uppercase tracking-wide">{action.label}</span>
            <span className="text-xs text-white/60">{action.description}</span>
          </a>
        ))}
      </div>
    </section>
  );
}
