"use client";

import { useEffect, useState } from "react";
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

  // Solid once scrolled OR while the mobile menu is open (so the logo/icon
  // stay legible against the opened panel). Transparent-with-white-text at
  // rest, so the header can float directly over the full-bleed Hero photo.
  const solid = isScrolled || isMenuOpen;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 h-[var(--header-h)] border-b transition-colors duration-200 ${
        solid ? "border-line bg-paper/95 backdrop-blur" : "border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-full max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="#"
          className={`font-display text-lg font-bold uppercase tracking-wide transition-colors ${
            solid ? "text-ink" : "text-white"
          }`}
        >
          {BUSINESS.name}
        </a>

        <nav className="hidden items-center gap-8 lg:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`text-sm font-medium transition-colors hover:text-steel ${
                solid ? "text-ink/80" : "text-white/90"
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a
          href={BUSINESS.phoneHref}
          className="hidden rounded-full bg-steel px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-steel-dark lg:inline-flex"
        >
          {BUSINESS.phone}
        </a>

        <button
          type="button"
          aria-expanded={isMenuOpen}
          aria-controls="mobile-nav"
          onClick={() => setIsMenuOpen((open) => !open)}
          className={`inline-flex h-10 w-10 items-center justify-center rounded-md transition-colors lg:hidden ${
            solid ? "text-ink" : "text-white"
          }`}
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
          className="absolute inset-x-0 top-[var(--header-h)] flex flex-col gap-1 border-b border-line bg-paper px-4 pb-4 lg:hidden"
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
