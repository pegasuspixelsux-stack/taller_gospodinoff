import { BUSINESS, NAV_LINKS } from "@/lib/business";

export function Footer() {
  const currentYear = new Date().getFullYear();
  const serviceLinks = NAV_LINKS.filter(
    (link) => link.href !== "#nosotros" && link.href !== "#contacto"
  );

  return (
    <footer className="bg-ink text-white/80">
      <div className="mx-auto grid max-w-[1440px] gap-10 px-4 py-16 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
        <div className="flex flex-col gap-3">
          <p className="font-display text-lg font-bold uppercase text-white">{BUSINESS.name}</p>
          <p className="text-sm">{BUSINESS.statusLine.join(" · ")}</p>
        </div>

        <div className="flex flex-col gap-3">
          <p className="text-sm font-semibold uppercase tracking-wide text-white">Servicios</p>
          <nav className="flex flex-col gap-2 text-sm">
            {serviceLinks.map((link) => (
              <a key={link.href} href={link.href} className="transition-colors hover:text-white">
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="flex flex-col gap-3">
          <p className="text-sm font-semibold uppercase tracking-wide text-white">Empresa</p>
          <nav className="flex flex-col gap-2 text-sm">
            <a href="#nosotros" className="transition-colors hover:text-white">
              Nosotros
            </a>
            <a href="#contacto" className="transition-colors hover:text-white">
              Contacto
            </a>
          </nav>
        </div>

        <div className="flex flex-col gap-3 text-sm">
          <p className="text-sm font-semibold uppercase tracking-wide text-white">Contacto</p>
          <p>{BUSINESS.address}</p>
          <a href={BUSINESS.phoneHref} className="transition-colors hover:text-white">
            {BUSINESS.phone}
          </a>
          <a href={`mailto:${BUSINESS.email}`} className="transition-colors hover:text-white">
            {BUSINESS.email}
          </a>
        </div>
      </div>

      <div className="border-t border-white/10 px-4 py-6 text-center text-xs text-white/50 sm:px-6 lg:px-8">
        © {currentYear} {BUSINESS.name}. Todos los derechos reservados.
      </div>
    </footer>
  );
}
