import Image from "next/image";
import { BUSINESS, NAV_LINKS } from "@/lib/business";

export function Footer() {
  const currentYear = new Date().getFullYear();
  const serviceLinks = NAV_LINKS.filter(
    (link) => link.href !== "#nosotros" && link.href !== "#contacto"
  );

  return (
    <footer className="bg-white text-ink/80">
      <div className="mx-auto grid max-w-[1440px] gap-10 px-4 py-16 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
        <div className="flex flex-col gap-3">
          <div className="relative h-10 w-40">
            <Image
              src="/images/logo_gospodinoff.png"
              alt={BUSINESS.name}
              fill
              className="object-contain object-left"
            />
          </div>
          <p className="text-sm">{BUSINESS.statusLine.join(" · ")}</p>
        </div>

        <div className="flex flex-col gap-3">
          <p className="text-sm font-semibold uppercase tracking-wide text-ink">Servicios</p>
          <nav className="flex flex-col gap-2 text-sm">
            {serviceLinks.map((link) => (
              <a key={link.href} href={link.href} className="transition-colors hover:text-steel">
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="flex flex-col gap-3">
          <p className="text-sm font-semibold uppercase tracking-wide text-ink">Empresa</p>
          <nav className="flex flex-col gap-2 text-sm">
            <a href="#nosotros" className="transition-colors hover:text-steel">
              Nosotros
            </a>
            <a href="#contacto" className="transition-colors hover:text-steel">
              Contacto
            </a>
          </nav>
        </div>

        <div className="flex flex-col gap-3 text-sm">
          <p className="text-sm font-semibold uppercase tracking-wide text-ink">Contacto</p>
          <p>{BUSINESS.address}</p>
          <a
            href={BUSINESS.phoneHref}
            className="inline-flex items-center gap-2 transition-colors hover:text-steel"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="h-4 w-4 shrink-0">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M3 5a2 2 0 0 1 2-2h2.28a1 1 0 0 1 .97.757l1.06 4.243a1 1 0 0 1-.502 1.11l-1.7.85a12.04 12.04 0 0 0 5.933 5.933l.85-1.7a1 1 0 0 1 1.11-.502l4.243 1.06a1 1 0 0 1 .757.97V19a2 2 0 0 1-2 2h-1C9.163 21 3 14.837 3 7V5z"
              />
            </svg>
            {BUSINESS.phone}
          </a>
          <a
            href={`mailto:${BUSINESS.email}`}
            className="inline-flex items-center gap-2 transition-colors hover:text-steel"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="h-4 w-4 shrink-0">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6z" />
              <path strokeLinecap="round" strokeLinejoin="round" d="m3 6 9 7 9-7" />
            </svg>
            {BUSINESS.email}
          </a>
        </div>
      </div>

      <div className="border-t border-line px-4 py-6 text-center text-xs text-ink/50 sm:px-6 lg:px-8">
        © {currentYear} {BUSINESS.name}. Todos los derechos reservados.
      </div>
    </footer>
  );
}
