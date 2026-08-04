import { QUICK_ACTIONS } from "@/lib/business";

export function MobileActionBar() {
  return (
    <nav
      aria-label="Acciones rápidas"
      className="fixed inset-x-0 bottom-0 z-40 flex border-t border-line bg-surface shadow-[0_-4px_12px_rgba(0,0,0,0.08)] lg:hidden"
    >
      {QUICK_ACTIONS.map((action) => (
        <a
          key={action.label}
          href={action.href}
          className="flex flex-1 flex-col items-center gap-0.5 py-3 text-center text-xs font-semibold uppercase tracking-wide text-ink transition-colors active:bg-line/40"
        >
          {action.label}
        </a>
      ))}
    </nav>
  );
}
