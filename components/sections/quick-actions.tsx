import { QUICK_ACTIONS } from "@/lib/business";

export function QuickActions() {
  return (
    <div className="sticky top-[var(--header-h)] z-30 hidden lg:block">
      <section className="-mt-32 bg-charcoal text-white shadow-xl">
        <div className="mx-auto grid max-w-[1440px] divide-y divide-white/10 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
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
    </div>
  );
}
