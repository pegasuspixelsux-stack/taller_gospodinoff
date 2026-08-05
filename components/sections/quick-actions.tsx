import { QUICK_ACTIONS } from "@/lib/business";

const ICONS = [
  // Llamar — phone
  <path
    key="phone"
    d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"
  />,
  // Cómo llegar — map pin
  <g key="pin">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
    <circle cx="12" cy="10" r="3" />
  </g>,
  // Escribinos — mail
  <g key="mail">
    <rect x="2" y="4" width="20" height="16" rx="2" />
    <path d="m22 6-10 7L2 6" />
  </g>,
];

export function QuickActions() {
  return (
    <section className="bg-red-900 text-white">
      <div className="mx-auto grid max-w-[1440px] gap-6 sm:grid-cols-3">
        {QUICK_ACTIONS.map((action, index) => (
          <a
            key={action.label}
            href={action.href}
            className="flex items-center gap-4 rounded-2xl p-6"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-[35px] w-[35px] shrink-0"
              aria-hidden="true"
            >
              {ICONS[index]}
            </svg>
            <div className="flex flex-col gap-1">
              <span className="text-sm font-semibold uppercase tracking-wide">{action.label}</span>
              <span className="text-xs text-white/70">{action.description}</span>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
