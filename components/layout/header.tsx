"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { BUSINESS, NAV_LINKS } from "@/lib/business";

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    function handleScroll() {
      setIsScrolled(window.scrollY > 8);
    }
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  function closeMenu() {
    setIsMenuOpen(false);
  }

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 h-[var(--header-h)] border-b bg-white transition-colors duration-200 ${
        isScrolled ? "border-line" : "border-transparent"
      }`}
    >
      <div className="mx-auto flex h-full max-w-[1440px] items-center justify-between px-4 sm:px-6 lg:px-8">
        <a href="#" className="relative block h-10 w-40">
          <Image
            src="/images/logo_gospodinoff.png"
            alt={BUSINESS.name}
            fill
            className="object-contain object-left"
            priority
          />
        </a>

        <nav className="hidden items-center gap-8 lg:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-ink/80 transition-colors hover:text-steel"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a
          href={BUSINESS.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden items-center gap-2 rounded-full bg-[#25D366] px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#1fb959] lg:inline-flex"
        >
          <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
            <path d="M12.004 2.003c-5.514 0-9.997 4.483-9.997 9.997 0 1.762.462 3.484 1.34 5.002L2 22l5.117-1.342a9.96 9.96 0 0 0 4.887 1.242h.004c5.514 0 9.997-4.483 9.997-9.997 0-2.671-1.04-5.182-2.929-7.071a9.935 9.935 0 0 0-7.072-2.829zm5.85 15.845a8.26 8.26 0 0 1-4.85 1.579h-.003a8.284 8.284 0 0 1-4.223-1.157l-.303-.18-3.037.796.811-2.961-.198-.304a8.264 8.264 0 0 1-1.267-4.42c0-4.582 3.729-8.311 8.313-8.311 2.221 0 4.308.866 5.877 2.437a8.255 8.255 0 0 1 2.432 5.878c0 4.583-3.729 8.312-8.312 8.312z" />
          </svg>
          {BUSINESS.phone}
        </a>

        <button
          type="button"
          aria-expanded={isMenuOpen}
          aria-controls="mobile-nav"
          onClick={() => setIsMenuOpen((open) => !open)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-md text-ink lg:hidden"
        >
          <span className="sr-only">{isMenuOpen ? "Cerrar menú" : "Abrir menú"}</span>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="h-6 w-6">
            {isMenuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 6l12 12M18 6l-12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 7h16M4 12h16M4 17h16" />
            )}
          </svg>
        </button>
      </div>

      {isMenuOpen ? (
        <nav
          id="mobile-nav"
          className="absolute inset-x-0 top-[var(--header-h)] flex flex-col gap-1 border-b border-line bg-white px-4 pb-4 lg:hidden"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={closeMenu}
              className="rounded-md px-2 py-3 text-base font-medium text-ink hover:bg-line/40"
            >
              {link.label}
            </a>
          ))}
          <a
            href={BUSINESS.phoneHref}
            onClick={closeMenu}
            className="mt-2 rounded-full bg-steel px-5 py-3 text-center text-sm font-semibold text-white"
          >
            Llamar: {BUSINESS.phone}
          </a>
        </nav>
      ) : null}
    </header>
  );
}
