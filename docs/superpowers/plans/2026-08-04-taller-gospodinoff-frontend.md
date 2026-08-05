# Taller Gospodinoff Frontend Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build the single-page Next.js App Router frontend for Taller Gospodinoff, a multi-brand automotive workshop, modeled structurally on Citroën's services page but with an original graphite/steel-blue visual identity.

**Architecture:** A componentized single-page composition — `app/page.tsx` renders ordered section components; persistent chrome (`Header`, `Footer`, `MobileActionBar`) lives in `app/layout.tsx`. All business facts (name, phone, address, nav items) come from one typed constants file, `lib/business.ts`. No routing beyond in-page anchors, no data fetching, no backend.

**Tech Stack:** Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4 (`@theme` tokens in `app/globals.css`), `next/font/google` (Archivo + Inter). No new dependencies are added.

## Global Constraints

These come from `docs/superpowers/specs/2026-08-04-taller-gospodinoff-frontend-design.md` and `PRODUCT.md`. Every task's requirements implicitly include this section.

- **Single page, anchored sections** — no separate routes. Nav links are in-page `#anchor` links.
- **Spanish (Uruguay) copy throughout**, `<html lang="es">`.
- **Original palette, not Citroën red** — graphite/charcoal + off-white + steel-blue accent. Exact tokens: `--color-ink #15191d`, `--color-charcoal #262b30`, `--color-paper #f6f5f2`, `--color-surface #ffffff`, `--color-line #e3e1dc`, `--color-steel #2b587f`, `--color-steel-dark #1e3e59`, `--color-steel-tint #e8f0f6`.
- **No fabricated testimonials, reviews, or customer quotes** — `PRODUCT.md` records none exist. Use the `TrustStats` credentials band instead.
- **No external image URLs** — every image slot is a structured `ImagePlaceholder` (labeled, aspect-ratio box), never a broken `<img>` or third-party URL.
- **Contact form is UI-only** — client-side validation only. On valid submit it opens a pre-filled `mailto:` to `mecanica@gospodinoff.com.uy` via a real `<a href="mailto:...">`; it never claims a message was "sent" to a backend that doesn't exist.
- **No automated test suite** (approved YAGNI decision). Every task's verification is: `npx tsc --noEmit` clean, `npm run lint` clean, and a manual dev-server check described in the task's own steps — not a pytest/jest-style test step.
- **Business facts** (do not invent beyond these): name "Taller Gospodinoff – Multimarcas"; status line "Servicio Oficial CITROËN | Servicio Especializado RENAULT & NISSAN | Atendemos todas las marcas"; 25+ years in Maldonado/Punta del Este; address "Avda. Roosevelt pda. 20 casi Acuña de Figueroa, Punta del Este - Maldonado - Uruguay"; phone `42271626`; email `mecanica@gospodinoff.com.uy`.
- **No dependency changes** — everything is built from what's already in `package.json`.

---

## File Structure

```
lib/
  business.ts                       — business facts, nav links, quick actions (single source of truth)

components/
  ui/
    button.tsx                      — primary/secondary/outline/outline-light link-or-button
    image-placeholder.tsx           — labeled aspect-ratio placeholder box (color-agnostic)
    section-heading.tsx             — eyebrow + title + description, dark/light tone
    service-card.tsx                — icon placeholder + title + description card
  layout/
    header.tsx                      — sticky nav, mobile menu (client)
    footer.tsx                      — multi-column footer
    mobile-action-bar.tsx           — fixed bottom call/location/contact bar (mobile only)
  sections/
    hero.tsx
    quick-actions.tsx
    brands-strip.tsx
    services-intro.tsx
    services-grid.tsx
    parts-products.tsx
    quality-policy.tsx
    trust-stats.tsx
    about.tsx
    contact.tsx                     — form with validation + mailto submit (client)

app/
  globals.css                       — modified: design tokens
  layout.tsx                        — modified: fonts, metadata, chrome
  page.tsx                          — modified: composes all sections
```

---

### Task 1: Design foundations — tokens, fonts, business data

**Files:**
- Modify: `app/globals.css`
- Modify: `app/layout.tsx`
- Create: `lib/business.ts`
- Modify: `app/page.tsx`

**Interfaces:**
- Produces: `BUSINESS` (object: `name`, `tagline`, `statusLine: string[]`, `yearsExperience: number`, `region`, `address`, `phone`, `phoneHref`, `email`), `NAV_LINKS: NavLink[]` (`{ label: string; href: string }`), `QUICK_ACTIONS: QuickAction[]` (`{ label: string; description: string; href: string }`) — all from `lib/business.ts`, imported by every later task.
- Produces: design tokens usable as Tailwind utilities: `bg-ink`, `text-ink`, `bg-charcoal`, `bg-paper`, `bg-surface`, `border-line`, `bg-steel`, `text-steel`, `bg-steel-dark`, `bg-steel-tint`, `font-display`, `font-sans`.

- [ ] **Step 1: Replace design tokens in `app/globals.css`**

```css
@import "tailwindcss";

@theme {
  --color-ink: #15191d;
  --color-charcoal: #262b30;
  --color-paper: #f6f5f2;
  --color-surface: #ffffff;
  --color-line: #e3e1dc;
  --color-steel: #2b587f;
  --color-steel-dark: #1e3e59;
  --color-steel-tint: #e8f0f6;
  --font-display: var(--font-archivo);
  --font-sans: var(--font-inter);
}

:root {
  --header-h: 4.5rem;
}

html {
  scroll-behavior: smooth;
  scroll-padding-top: var(--header-h);
}
```

- [ ] **Step 2: Create `lib/business.ts`**

```ts
export const BUSINESS = {
  name: "Taller Gospodinoff",
  tagline: "Multimarcas",
  statusLine: [
    "Servicio Oficial CITROËN",
    "Servicio Especializado RENAULT & NISSAN",
    "Atendemos todas las marcas",
  ],
  yearsExperience: 25,
  region: "Maldonado y la región este de Uruguay",
  address:
    "Avda. Roosevelt pda. 20 casi Acuña de Figueroa, Punta del Este - Maldonado - Uruguay",
  phone: "42271626",
  phoneHref: "tel:+59842271626",
  email: "mecanica@gospodinoff.com.uy",
} as const;

export type NavLink = {
  label: string;
  href: string;
};

export const NAV_LINKS: NavLink[] = [
  { label: "Servicios", href: "#servicios" },
  { label: "Diagnóstico", href: "#diagnostico" },
  { label: "Sintonización", href: "#sintonizacion" },
  { label: "Autolavado", href: "#autolavado" },
  { label: "Nosotros", href: "#nosotros" },
  { label: "Contacto", href: "#contacto" },
];

export type QuickAction = {
  label: string;
  description: string;
  href: string;
};

export const QUICK_ACTIONS: QuickAction[] = [
  { label: "Llamar", description: "Hablá con el taller", href: BUSINESS.phoneHref },
  { label: "Cómo llegar", description: "Punta del Este, Maldonado", href: "#contacto" },
  {
    label: "Escribinos",
    description: "Contacto por email",
    href: `mailto:${BUSINESS.email}`,
  },
];
```

- [ ] **Step 3: Update fonts and metadata in `app/layout.tsx`**

```tsx
import type { Metadata } from "next";
import { Archivo, Inter } from "next/font/google";
import "./globals.css";

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Taller Gospodinoff — Servicio Multimarcas en Punta del Este",
  description:
    "Servicio Oficial Citroën y especializado Renault y Nissan. Diagnóstico, sintonización, mantenimiento y autolavado en Maldonado, Uruguay.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      className={`${archivo.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-paper pb-16 font-sans text-ink md:pb-0">
        {children}
      </body>
    </html>
  );
}
```

- [ ] **Step 4: Replace `app/page.tsx` with a minimal smoke-test page**

```tsx
export default function Home() {
  return (
    <main className="flex min-h-[60vh] items-center justify-center">
      <p className="font-display text-2xl font-bold uppercase text-ink">
        Taller Gospodinoff
      </p>
    </main>
  );
}
```

- [ ] **Step 5: Verify types and lint**

Run: `npx tsc --noEmit`
Expected: no errors.

Run: `npm run lint`
Expected: no errors.

- [ ] **Step 6: Manual verification**

Run `npm run dev`, open `http://localhost:3000`. Verify: the page background is off-white (not pure white, not the old dark-mode scaffold), the text "Taller Gospodinoff" is bold, uppercase, and rendered in a distinct display typeface (not the browser default), and there are no console errors.

- [ ] **Step 7: Commit**

```bash
git add app/globals.css app/layout.tsx app/page.tsx lib/business.ts
git commit -m "feat: design tokens, fonts, and business data foundation"
```

---

### Task 2: UI primitives

**Files:**
- Create: `components/ui/button.tsx`
- Create: `components/ui/image-placeholder.tsx`
- Create: `components/ui/section-heading.tsx`
- Create: `components/ui/service-card.tsx`

**Interfaces:**
- Consumes: none (pure presentational; color tokens from Task 1's `@theme`).
- Produces: `Button({ variant?: "primary" | "secondary" | "outline" | "outline-light"; href?: string; onClick?: MouseEventHandler; className?: string; children: ReactNode })`, `ImagePlaceholder({ label: string; aspectRatio?: string; fill?: boolean; className?: string })`, `SectionHeading({ eyebrow?: string; title: string; description?: string; align?: "left" | "center"; tone?: "dark" | "light"; className?: string })`, `ServiceCard({ id?: string; title: string; description: string })` — all default exports are named exports, imported by every section task from Task 4 onward.

This task has no standalone visual output (nothing renders these yet), so verification here is type-checking and lint only; each component is visually confirmed the first time it's consumed, starting Task 4.

- [ ] **Step 1: Create `components/ui/button.tsx`**

```tsx
import type { MouseEventHandler, ReactNode } from "react";

type ButtonVariant = "primary" | "secondary" | "outline" | "outline-light";

const VARIANT_STYLES: Record<ButtonVariant, string> = {
  primary: "bg-steel text-white hover:bg-steel-dark",
  secondary: "bg-ink text-white hover:bg-charcoal",
  outline: "border border-ink text-ink hover:bg-ink hover:text-white",
  "outline-light": "border border-white text-white hover:bg-white hover:text-ink",
};

const BASE_STYLES =
  "inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold tracking-wide transition-colors duration-200";

type ButtonProps = {
  variant?: ButtonVariant;
  href?: string;
  onClick?: MouseEventHandler<HTMLAnchorElement | HTMLButtonElement>;
  className?: string;
  children: ReactNode;
};

export function Button({
  variant = "primary",
  href,
  onClick,
  className = "",
  children,
}: ButtonProps) {
  const classes = [BASE_STYLES, VARIANT_STYLES[variant], className]
    .filter(Boolean)
    .join(" ");

  if (href) {
    return (
      <a href={href} className={classes} onClick={onClick}>
        {children}
      </a>
    );
  }

  return (
    <button type="button" className={classes} onClick={onClick}>
      {children}
    </button>
  );
}
```

- [ ] **Step 2: Create `components/ui/image-placeholder.tsx`**

Deliberately color-agnostic: it only owns layout (centering, aspect ratio, text sizing). Every call site supplies its own border/background/text color via `className`, so two color declarations never collide in the same class list.

```tsx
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
```

- [ ] **Step 3: Create `components/ui/section-heading.tsx`**

```tsx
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
        className={`font-display text-3xl font-bold uppercase leading-tight sm:text-4xl ${styles.title}`}
      >
        {title}
      </h2>
      {description ? (
        <p className={`text-base ${styles.description}`}>{description}</p>
      ) : null}
    </div>
  );
}
```

- [ ] **Step 4: Create `components/ui/service-card.tsx`**

```tsx
import { ImagePlaceholder } from "@/components/ui/image-placeholder";

type ServiceCardProps = {
  id?: string;
  title: string;
  description: string;
};

export function ServiceCard({ id, title, description }: ServiceCardProps) {
  return (
    <div
      id={id}
      className="flex flex-col gap-4 rounded-2xl border border-line bg-surface p-6 transition-shadow duration-200 hover:shadow-lg"
    >
      <ImagePlaceholder
        label={`Placeholder: icono ${title}`}
        aspectRatio="1/1"
        className="w-14 rounded-xl border-line bg-line/50 text-xs text-ink/50"
      />
      <h3 className="font-display text-xl font-bold text-ink">{title}</h3>
      <p className="text-sm text-ink/70">{description}</p>
    </div>
  );
}
```

- [ ] **Step 5: Verify types and lint**

Run: `npx tsc --noEmit`
Expected: no errors.

Run: `npm run lint`
Expected: no errors.

- [ ] **Step 6: Commit**

```bash
git add components/ui
git commit -m "feat: add Button, ImagePlaceholder, SectionHeading, ServiceCard primitives"
```

---

### Task 3: Layout chrome — Header, Footer, MobileActionBar

**Files:**
- Create: `components/layout/header.tsx`
- Create: `components/layout/footer.tsx`
- Create: `components/layout/mobile-action-bar.tsx`
- Modify: `app/layout.tsx`

**Interfaces:**
- Consumes: `BUSINESS`, `NAV_LINKS`, `QUICK_ACTIONS` from `@/lib/business` (Task 1).
- Produces: `Header`, `Footer`, `MobileActionBar` components, wired into the root layout so they wrap every page's content.

- [ ] **Step 1: Create `components/layout/header.tsx`**

```tsx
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

  return (
    <header
      className={`sticky top-0 z-50 h-[var(--header-h)] border-b transition-colors duration-200 ${
        isScrolled ? "border-line bg-paper/95 backdrop-blur" : "border-transparent bg-paper"
      }`}
    >
      <div className="mx-auto flex h-full max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a href="#" className="font-display text-lg font-bold uppercase tracking-wide text-ink">
          {BUSINESS.name}
        </a>

        <nav className="hidden items-center gap-8 md:flex">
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
          href={BUSINESS.phoneHref}
          className="hidden rounded-full bg-steel px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-steel-dark md:inline-flex"
        >
          {BUSINESS.phone}
        </a>

        <button
          type="button"
          aria-expanded={isMenuOpen}
          aria-controls="mobile-nav"
          onClick={() => setIsMenuOpen((open) => !open)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-md text-ink md:hidden"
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
          className="absolute inset-x-0 top-[var(--header-h)] flex flex-col gap-1 border-b border-line bg-paper px-4 pb-4 md:hidden"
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
```

- [ ] **Step 2: Create `components/layout/mobile-action-bar.tsx`**

```tsx
import { QUICK_ACTIONS } from "@/lib/business";

export function MobileActionBar() {
  return (
    <nav
      aria-label="Acciones rápidas"
      className="fixed inset-x-0 bottom-0 z-40 flex border-t border-line bg-surface shadow-[0_-4px_12px_rgba(0,0,0,0.08)] md:hidden"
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
```

- [ ] **Step 3: Create `components/layout/footer.tsx`**

```tsx
import { BUSINESS, NAV_LINKS } from "@/lib/business";

export function Footer() {
  const currentYear = new Date().getFullYear();
  const serviceLinks = NAV_LINKS.filter(
    (link) => link.href !== "#nosotros" && link.href !== "#contacto"
  );

  return (
    <footer className="bg-ink text-white/80">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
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
```

- [ ] **Step 4: Wire chrome into `app/layout.tsx`**

```tsx
import type { Metadata } from "next";
import { Archivo, Inter } from "next/font/google";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { MobileActionBar } from "@/components/layout/mobile-action-bar";
import "./globals.css";

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Taller Gospodinoff — Servicio Multimarcas en Punta del Este",
  description:
    "Servicio Oficial Citroën y especializado Renault y Nissan. Diagnóstico, sintonización, mantenimiento y autolavado en Maldonado, Uruguay.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      className={`${archivo.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-paper pb-16 font-sans text-ink md:pb-0">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <MobileActionBar />
      </body>
    </html>
  );
}
```

- [ ] **Step 5: Verify types and lint**

Run: `npx tsc --noEmit`
Expected: no errors.

Run: `npm run lint`
Expected: no errors.

- [ ] **Step 6: Manual verification**

With `npm run dev` running, open `http://localhost:3000` at a desktop width (≥1024px): confirm the header is sticky (stays fixed while scrolling), shows nav links and a phone CTA, and the footer renders at the bottom with 4 columns and correct contact details. Resize to a mobile width (375px): confirm the desktop nav and phone CTA are hidden, a hamburger button appears, clicking it opens a full-width mobile menu with all 6 nav links plus a "Llamar" CTA, clicking any link closes the menu, and a fixed 3-item action bar ("Llamar", "Cómo llegar", "Escribinos") is pinned to the bottom of the viewport. At desktop width, confirm that bottom bar is not present.

- [ ] **Step 7: Commit**

```bash
git add components/layout app/layout.tsx
git commit -m "feat: add sticky header, footer, and mobile action bar"
```

---

### Task 4: Hero and QuickActions

**Files:**
- Create: `components/sections/hero.tsx`
- Create: `components/sections/quick-actions.tsx`
- Modify: `app/page.tsx`

**Interfaces:**
- Consumes: `BUSINESS`, `QUICK_ACTIONS` from `@/lib/business`; `Button`, `ImagePlaceholder` from `@/components/ui/*`.
- Produces: `Hero`, `QuickActions` components, composed into `app/page.tsx`.

- [ ] **Step 1: Create `components/sections/hero.tsx`**

```tsx
import { BUSINESS } from "@/lib/business";
import { Button } from "@/components/ui/button";
import { ImagePlaceholder } from "@/components/ui/image-placeholder";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-ink text-white">
      <ImagePlaceholder
        label="Placeholder: fachada del taller"
        fill
        className="z-0 border-0 bg-ink text-white/25"
      />
      <div className="relative z-10 mx-auto flex max-w-6xl flex-col gap-6 px-4 py-24 sm:px-6 lg:px-8 lg:py-32">
        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-steel-tint">
          {BUSINESS.tagline} · {BUSINESS.yearsExperience}+ años en Maldonado
        </p>
        <h1 className="max-w-3xl font-display text-4xl font-bold uppercase leading-[1.05] sm:text-5xl lg:text-6xl">
          {BUSINESS.name} — servicio multimarcas de confianza
        </h1>
        <p className="max-w-xl text-base text-white/80 sm:text-lg">
          {BUSINESS.statusLine.join(" · ")}
        </p>
        <div className="flex flex-wrap gap-4">
          <Button href={BUSINESS.phoneHref} variant="primary">
            Llamar al taller
          </Button>
          <Button href="#servicios" variant="outline-light">
            Ver servicios
          </Button>
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Create `components/sections/quick-actions.tsx`**

```tsx
import { QUICK_ACTIONS } from "@/lib/business";

export function QuickActions() {
  return (
    <section className="border-b border-line bg-charcoal text-white">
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
```

- [ ] **Step 3: Compose into `app/page.tsx`**

```tsx
import { Hero } from "@/components/sections/hero";
import { QuickActions } from "@/components/sections/quick-actions";

export default function Home() {
  return (
    <>
      <Hero />
      <QuickActions />
    </>
  );
}
```

- [ ] **Step 4: Verify types and lint**

Run: `npx tsc --noEmit`
Expected: no errors.

Run: `npm run lint`
Expected: no errors.

- [ ] **Step 5: Manual verification**

With `npm run dev` running, open `http://localhost:3000`. Confirm the hero fills the viewport width with a dark background, a labeled placeholder box behind the text (not a broken image), a bold uppercase headline, the status line, and two CTA buttons — "Llamar al taller" (solid steel-blue) and "Ver servicios" (white outline). Confirm "Llamar al taller" is a real `tel:` link (hover shows `tel:+59842271626` in the browser status bar) and "Ver servicios" scrolls down when a `#servicios` element exists (it won't yet — that's expected, added in Task 5). Below the hero, confirm the 3-item quick-actions bar renders on a dark charcoal background, full width on mobile (stacked) and 3 columns on desktop.

- [ ] **Step 6: Commit**

```bash
git add components/sections/hero.tsx components/sections/quick-actions.tsx app/page.tsx
git commit -m "feat: add Hero and QuickActions sections"
```

---

### Task 5: BrandsStrip and ServicesIntro

**Files:**
- Create: `components/sections/brands-strip.tsx`
- Create: `components/sections/services-intro.tsx`
- Modify: `app/page.tsx`

**Interfaces:**
- Consumes: `BUSINESS` from `@/lib/business`; `Button`, `SectionHeading`, `ImagePlaceholder` from `@/components/ui/*`.
- Produces: `BrandsStrip`, `ServicesIntro` components, composed into `app/page.tsx`. `ServicesIntro` is designed to sit inside the `id="servicios"` wrapper that Task 6 completes (this task adds the wrapper).

- [ ] **Step 1: Create `components/sections/brands-strip.tsx`**

```tsx
import { BUSINESS } from "@/lib/business";
import { ImagePlaceholder } from "@/components/ui/image-placeholder";

const BRANDS = ["Citroën", "Renault", "Nissan"] as const;

export function BrandsStrip() {
  return (
    <section className="border-b border-line bg-paper py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-4 sm:px-6 lg:px-8">
        <p className="text-center text-sm font-semibold uppercase tracking-[0.2em] text-ink/60">
          {BUSINESS.statusLine.join(" · ")}
        </p>
        <div className="flex flex-wrap items-center justify-center gap-6">
          {BRANDS.map((brand) => (
            <ImagePlaceholder
              key={brand}
              label={`Placeholder: logo ${brand}`}
              aspectRatio="3/1"
              className="w-32 rounded-lg border-line bg-line/40 text-xs text-ink/50"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Create `components/sections/services-intro.tsx`**

```tsx
import { BUSINESS } from "@/lib/business";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { ImagePlaceholder } from "@/components/ui/image-placeholder";

export function ServicesIntro() {
  return (
    <div className="grid gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:items-center lg:gap-16 lg:px-0 lg:py-24">
      <div className="flex flex-col gap-6">
        <SectionHeading
          eyebrow="Nuestros servicios"
          title="Servicio oficial y especializado, para todas las marcas"
          description={`Con ${BUSINESS.yearsExperience}+ años de trayectoria en ${BUSINESS.region}, combinamos el respaldo de marca con la flexibilidad de un taller multimarcas.`}
        />
        <div className="flex flex-wrap gap-4">
          <Button href="#diagnostico" variant="primary">
            Ver diagnóstico
          </Button>
          <Button href="#contacto" variant="outline">
            Solicitar turno
          </Button>
        </div>
      </div>
      <ImagePlaceholder
        label="Placeholder: mecánico trabajando"
        aspectRatio="4/3"
        className="rounded-2xl border-line bg-line/40 text-ink/40"
      />
    </div>
  );
}
```

- [ ] **Step 3: Compose into `app/page.tsx`**

```tsx
import { Hero } from "@/components/sections/hero";
import { QuickActions } from "@/components/sections/quick-actions";
import { BrandsStrip } from "@/components/sections/brands-strip";
import { ServicesIntro } from "@/components/sections/services-intro";

export default function Home() {
  return (
    <>
      <Hero />
      <QuickActions />
      <BrandsStrip />
      <section id="servicios" className="mx-auto max-w-6xl">
        <ServicesIntro />
      </section>
    </>
  );
}
```

- [ ] **Step 4: Verify types and lint**

Run: `npx tsc --noEmit`
Expected: no errors.

Run: `npm run lint`
Expected: no errors.

- [ ] **Step 5: Manual verification**

With `npm run dev` running, open `http://localhost:3000`. Confirm a brands strip renders below the quick-actions bar with the status line and 3 labeled logo placeholders. Below that, confirm a two-column block (stacked on mobile, side-by-side on desktop ≥1024px) with a headline, description mentioning "25+ años", two CTA buttons, and an image placeholder. Click "Ver servicios" in the header nav or hero — confirm the page now scrolls smoothly to this section with the sticky header not overlapping its top edge.

- [ ] **Step 6: Commit**

```bash
git add components/sections/brands-strip.tsx components/sections/services-intro.tsx app/page.tsx
git commit -m "feat: add BrandsStrip and ServicesIntro sections"
```

---

### Task 6: ServicesGrid and PartsProducts

**Files:**
- Create: `components/sections/services-grid.tsx`
- Create: `components/sections/parts-products.tsx`
- Modify: `app/page.tsx`

**Interfaces:**
- Consumes: `ServiceCard` from `@/components/ui/service-card`; `SectionHeading`, `ImagePlaceholder` from `@/components/ui/*`.
- Produces: `ServicesGrid`, `PartsProducts` components. `ServicesGrid` renders 4 `ServiceCard`s with `id`s `diagnostico`, `sintonizacion`, `mantenimiento`, `autolavado` — `diagnostico`, `sintonizacion`, and `autolavado` are the exact anchor targets `NAV_LINKS` (Task 1) already points to.

- [ ] **Step 1: Create `components/sections/services-grid.tsx`**

```tsx
import { ServiceCard } from "@/components/ui/service-card";

const SERVICES = [
  {
    id: "diagnostico",
    title: "Diagnóstico",
    description:
      "Escaneo computarizado para identificar fallas con precisión antes de intervenir.",
  },
  {
    id: "sintonizacion",
    title: "Sintonización",
    description:
      "Puesta a punto del motor para recuperar potencia, respuesta y eficiencia de combustible.",
  },
  {
    id: "mantenimiento",
    title: "Mantenimiento multimarcas",
    description:
      "Service completo para Citroën, Renault, Nissan y todas las marcas, con piezas originales.",
  },
  {
    id: "autolavado",
    title: "Autolavado",
    description: "Lavado y detailing para que tu auto salga del taller tan cuidado como entró.",
  },
] as const;

export function ServicesGrid() {
  return (
    <div className="grid gap-6 px-4 pb-16 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-0 lg:pb-24">
      {SERVICES.map((service) => (
        <ServiceCard
          key={service.id}
          id={service.id}
          title={service.title}
          description={service.description}
        />
      ))}
    </div>
  );
}
```

- [ ] **Step 2: Create `components/sections/parts-products.tsx`**

```tsx
import { SectionHeading } from "@/components/ui/section-heading";
import { ImagePlaceholder } from "@/components/ui/image-placeholder";

export function PartsProducts() {
  return (
    <section className="bg-charcoal text-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:items-center lg:gap-16 lg:px-8 lg:py-24">
        <ImagePlaceholder
          label="Placeholder: productos BlueChem y repuestos originales"
          aspectRatio="4/3"
          className="order-last rounded-2xl border-white/10 bg-white/5 text-white/40 lg:order-first"
        />
        <div className="flex flex-col gap-6">
          <SectionHeading
            eyebrow="Repuestos y productos"
            title="Piezas originales y tecnología alemana BlueChem"
            description="Usamos repuestos y accesorios originales, junto a productos BlueChem de tecnología alemana para proteger el motor y recuperar potencia."
            tone="light"
          />
          <p className="max-w-md text-sm text-white/70">
            Cada intervención respeta los estándares del fabricante, sin resignar la
            flexibilidad de un taller multimarcas.
          </p>
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 3: Compose into `app/page.tsx`**

```tsx
import { Hero } from "@/components/sections/hero";
import { QuickActions } from "@/components/sections/quick-actions";
import { BrandsStrip } from "@/components/sections/brands-strip";
import { ServicesIntro } from "@/components/sections/services-intro";
import { ServicesGrid } from "@/components/sections/services-grid";
import { PartsProducts } from "@/components/sections/parts-products";

export default function Home() {
  return (
    <>
      <Hero />
      <QuickActions />
      <BrandsStrip />
      <section id="servicios" className="mx-auto max-w-6xl">
        <ServicesIntro />
        <ServicesGrid />
      </section>
      <PartsProducts />
    </>
  );
}
```

- [ ] **Step 4: Verify types and lint**

Run: `npx tsc --noEmit`
Expected: no errors.

Run: `npm run lint`
Expected: no errors.

- [ ] **Step 5: Manual verification**

With `npm run dev` running, confirm a 4-card grid renders below `ServicesIntro` (1 column on mobile, 2 on tablet, 4 on desktop), each with an icon placeholder, title, and description, and a visible hover shadow on desktop. Click the header nav's "Diagnóstico", "Sintonización", and "Autolavado" links one at a time — confirm each scrolls smoothly to its matching card without the sticky header covering it. Below the grid, confirm a dark two-column block with a BlueChem/parts placeholder and heading — on mobile the placeholder appears below the text (not above), on desktop it appears on the left.

- [ ] **Step 6: Commit**

```bash
git add components/sections/services-grid.tsx components/sections/parts-products.tsx app/page.tsx
git commit -m "feat: add ServicesGrid and PartsProducts sections"
```

---

### Task 7: QualityPolicy

**Files:**
- Create: `components/sections/quality-policy.tsx`
- Modify: `app/page.tsx`

**Interfaces:**
- Consumes: `SectionHeading` from `@/components/ui/section-heading`.
- Produces: `QualityPolicy` component.

- [ ] **Step 1: Create `components/sections/quality-policy.tsx`**

```tsx
import { SectionHeading } from "@/components/ui/section-heading";

const PILLARS = [
  {
    title: "Misión",
    description:
      "Brindar un servicio mecánico confiable y transparente, con el respaldo oficial de las marcas que representamos y atención cercana para cada cliente.",
  },
  {
    title: "Visión",
    description:
      "Ser el taller multimarcas de referencia en Maldonado y la región este, reconocido por su compromiso ético y su equipo especializado.",
  },
  {
    title: "Política de calidad",
    description:
      "Trabajar siempre según los estándares del fabricante, con personal capacitado y piezas originales, revisando cada servicio antes de la entrega.",
  },
] as const;

export function QualityPolicy() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <SectionHeading
        eyebrow="Compromiso"
        title="Misión, visión y política de calidad"
        align="center"
      />
      <div className="mt-12 grid gap-8 sm:grid-cols-3">
        {PILLARS.map((pillar) => (
          <div
            key={pillar.title}
            className="flex flex-col gap-3 rounded-2xl border border-line bg-surface p-6"
          >
            <h3 className="font-display text-lg font-bold uppercase text-ink">{pillar.title}</h3>
            <p className="text-sm text-ink/70">{pillar.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Compose into `app/page.tsx`**

Add the import and place `<QualityPolicy />` after `<PartsProducts />`:

```tsx
import { QualityPolicy } from "@/components/sections/quality-policy";
```

```tsx
      <PartsProducts />
      <QualityPolicy />
```

- [ ] **Step 3: Verify types and lint**

Run: `npx tsc --noEmit`
Expected: no errors.

Run: `npm run lint`
Expected: no errors.

- [ ] **Step 4: Manual verification**

With `npm run dev` running, confirm a centered heading "Misión, visión y política de calidad" renders below the parts/products section, followed by 3 cards (stacked on mobile, 3 columns on desktop) each with a title and paragraph — no fabricated statistics or customer names, only the mission/vision/quality copy above.

- [ ] **Step 5: Commit**

```bash
git add components/sections/quality-policy.tsx app/page.tsx
git commit -m "feat: add QualityPolicy section"
```

---

### Task 8: TrustStats and About

**Files:**
- Create: `components/sections/trust-stats.tsx`
- Create: `components/sections/about.tsx`
- Modify: `app/page.tsx`

**Interfaces:**
- Consumes: `BUSINESS` from `@/lib/business`; `SectionHeading`, `ImagePlaceholder` from `@/components/ui/*`.
- Produces: `TrustStats`, `About` components. `About` renders inside a `<section id="nosotros">`, matching the `#nosotros` target `NAV_LINKS` (Task 1) already points to.

- [ ] **Step 1: Create `components/sections/trust-stats.tsx`**

This replaces the reference's "Clientes felices" idea with real, non-fabricated numbers, per the approved spec (`PRODUCT.md` records no testimonials exist).

```tsx
import { BUSINESS } from "@/lib/business";

const STATS = [
  { value: `${BUSINESS.yearsExperience}+`, label: "años de trayectoria" },
  { value: "3", label: "marcas oficiales/especializadas" },
  { value: "100%", label: "piezas originales y BlueChem" },
] as const;

export function TrustStats() {
  return (
    <section className="border-y border-line bg-steel-tint">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:grid-cols-3 sm:px-6 lg:px-8">
        {STATS.map((stat) => (
          <div key={stat.label} className="flex flex-col items-center gap-1 text-center">
            <span className="font-display text-4xl font-bold text-steel">{stat.value}</span>
            <span className="text-sm font-medium text-ink/70">{stat.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Create `components/sections/about.tsx`**

```tsx
import { BUSINESS } from "@/lib/business";
import { SectionHeading } from "@/components/ui/section-heading";
import { ImagePlaceholder } from "@/components/ui/image-placeholder";

export function About() {
  return (
    <section id="nosotros" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <div className="grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-16">
        <ImagePlaceholder
          label="Placeholder: equipo del taller"
          aspectRatio="4/3"
          className="rounded-2xl border-line bg-line/40 text-ink/40"
        />
        <div className="flex flex-col gap-6">
          <SectionHeading
            eyebrow="Sobre nosotros"
            title={`${BUSINESS.yearsExperience}+ años cuidando autos en Punta del Este`}
            description={`${BUSINESS.name} es un taller ${BUSINESS.tagline.toLowerCase()} en ${BUSINESS.region}, con el respaldo oficial de Citroën y la especialización en Renault y Nissan.`}
          />
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 3: Compose into `app/page.tsx`**

Add the imports and place both after `<QualityPolicy />`:

```tsx
import { TrustStats } from "@/components/sections/trust-stats";
import { About } from "@/components/sections/about";
```

```tsx
      <QualityPolicy />
      <TrustStats />
      <About />
```

- [ ] **Step 4: Verify types and lint**

Run: `npx tsc --noEmit`
Expected: no errors.

Run: `npm run lint`
Expected: no errors.

- [ ] **Step 5: Manual verification**

With `npm run dev` running, confirm a light-blue stats band renders with 3 numbers ("25+", "3", "100%") and labels, then an about section with an image placeholder and copy mentioning the 25+ year trajectory and Punta del Este. Click "Nosotros" in the header nav — confirm it scrolls to this section without the header overlapping it.

- [ ] **Step 6: Commit**

```bash
git add components/sections/trust-stats.tsx components/sections/about.tsx app/page.tsx
git commit -m "feat: add TrustStats and About sections"
```

---

### Task 9: Contact

**Files:**
- Create: `components/sections/contact.tsx`
- Modify: `app/page.tsx`

**Interfaces:**
- Consumes: `BUSINESS` from `@/lib/business`; `SectionHeading`, `ImagePlaceholder`, `Button` from `@/components/ui/*`.
- Produces: `Contact` component, rendering inside `<section id="contacto">`, matching the `#contacto` target `NAV_LINKS` (Task 1) and `QUICK_ACTIONS` (Task 1) already point to.

This is the one section with real logic: client-side validation and a `mailto:` link builder, both pure functions defined in the file so they're easy to read end-to-end.

- [ ] **Step 1: Create `components/sections/contact.tsx`**

```tsx
"use client";

import { useMemo, useState, type ChangeEvent } from "react";
import { BUSINESS } from "@/lib/business";
import { SectionHeading } from "@/components/ui/section-heading";
import { ImagePlaceholder } from "@/components/ui/image-placeholder";
import { Button } from "@/components/ui/button";

type FormValues = {
  name: string;
  email: string;
  phone: string;
  message: string;
};

type FormErrors = Partial<Record<keyof FormValues, string>>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {};
  if (!values.name.trim()) errors.name = "Ingresá tu nombre.";
  if (!values.email.trim()) {
    errors.email = "Ingresá tu email.";
  } else if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = "Ingresá un email válido.";
  }
  if (!values.message.trim()) errors.message = "Contanos qué necesitás.";
  return errors;
}

function buildMailtoHref(values: FormValues): string {
  const subject = `Consulta de ${values.name || "un cliente"} — ${BUSINESS.name}`;
  const bodyLines = [
    values.message,
    "",
    `Nombre: ${values.name}`,
    `Email: ${values.email}`,
    values.phone ? `Teléfono: ${values.phone}` : null,
  ].filter((line): line is string => line !== null);
  const params = new URLSearchParams({ subject, body: bodyLines.join("\n") });
  return `mailto:${BUSINESS.email}?${params.toString()}`;
}

const INITIAL_VALUES: FormValues = { name: "", email: "", phone: "", message: "" };

export function Contact() {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [touched, setTouched] = useState<Partial<Record<keyof FormValues, boolean>>>({});

  const errors = useMemo(() => validate(values), [values]);
  const isValid = Object.keys(errors).length === 0;

  function handleChange(field: keyof FormValues) {
    return (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setValues((prev) => ({ ...prev, [field]: event.target.value }));
    };
  }

  function handleBlur(field: keyof FormValues) {
    return () => setTouched((prev) => ({ ...prev, [field]: true }));
  }

  function markAllTouched() {
    setTouched({ name: true, email: true, phone: true, message: true });
  }

  return (
    <section id="contacto" className="bg-paper">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8 lg:py-24">
        <div className="flex flex-col gap-6">
          <SectionHeading
            eyebrow="Contacto"
            title="Escribinos o llamanos"
            description="Respondemos por teléfono, email o en el taller. Contanos qué necesita tu auto."
          />

          <form className="flex flex-col gap-4" noValidate>
            <div className="flex flex-col gap-1">
              <label htmlFor="contact-name" className="text-sm font-medium text-ink">
                Nombre
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                value={values.name}
                onChange={handleChange("name")}
                onBlur={handleBlur("name")}
                className="rounded-lg border border-line bg-surface px-4 py-3 text-sm text-ink outline-none focus:border-steel"
              />
              {touched.name && errors.name ? (
                <p className="text-xs text-red-600">{errors.name}</p>
              ) : null}
            </div>

            <div className="flex flex-col gap-1">
              <label htmlFor="contact-email" className="text-sm font-medium text-ink">
                Email
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                value={values.email}
                onChange={handleChange("email")}
                onBlur={handleBlur("email")}
                className="rounded-lg border border-line bg-surface px-4 py-3 text-sm text-ink outline-none focus:border-steel"
              />
              {touched.email && errors.email ? (
                <p className="text-xs text-red-600">{errors.email}</p>
              ) : null}
            </div>

            <div className="flex flex-col gap-1">
              <label htmlFor="contact-phone" className="text-sm font-medium text-ink">
                Teléfono <span className="text-ink/40">(opcional)</span>
              </label>
              <input
                id="contact-phone"
                name="phone"
                type="tel"
                value={values.phone}
                onChange={handleChange("phone")}
                className="rounded-lg border border-line bg-surface px-4 py-3 text-sm text-ink outline-none focus:border-steel"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label htmlFor="contact-message" className="text-sm font-medium text-ink">
                Mensaje
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                value={values.message}
                onChange={handleChange("message")}
                onBlur={handleBlur("message")}
                className="rounded-lg border border-line bg-surface px-4 py-3 text-sm text-ink outline-none focus:border-steel"
              />
              {touched.message && errors.message ? (
                <p className="text-xs text-red-600">{errors.message}</p>
              ) : null}
            </div>

            <Button
              href={isValid ? buildMailtoHref(values) : undefined}
              variant="primary"
              onClick={markAllTouched}
              className={isValid ? "mt-2" : "mt-2 opacity-60"}
            >
              Enviar mensaje
            </Button>
            <p className="text-xs text-ink/50">
              Se abrirá tu programa de email para enviar el mensaje a {BUSINESS.email}.
            </p>
          </form>
        </div>

        <div className="flex flex-col gap-6">
          <ImagePlaceholder
            label="Placeholder: mapa de ubicación"
            aspectRatio="4/3"
            className="rounded-2xl border-line bg-line/40 text-ink/40"
          />
          <div className="flex flex-col gap-2 text-sm text-ink/70">
            <p className="font-semibold text-ink">{BUSINESS.name}</p>
            <p>{BUSINESS.address}</p>
            <p>
              <a href={BUSINESS.phoneHref} className="text-steel hover:underline">
                {BUSINESS.phone}
              </a>
            </p>
            <p>
              <a href={`mailto:${BUSINESS.email}`} className="text-steel hover:underline">
                {BUSINESS.email}
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Compose into `app/page.tsx`**

Add the import and place `<Contact />` last:

```tsx
import { Contact } from "@/components/sections/contact";
```

```tsx
      <About />
      <Contact />
```

- [ ] **Step 3: Verify types and lint**

Run: `npx tsc --noEmit`
Expected: no errors.

Run: `npm run lint`
Expected: no errors.

- [ ] **Step 4: Manual verification**

With `npm run dev` running, scroll to the contact section (or click "Contacto" in the nav). Click "Enviar mensaje" with all fields empty — confirm inline error messages appear under Nombre, Email, and Mensaje (Teléfono has none, it's optional), and the button stays muted. Fill Nombre and Mensaje but leave Email as `not-an-email` — confirm only the email error remains. Fill Email with a valid address — confirm all errors clear and the button becomes fully opaque. Hover the button — confirm the browser status bar shows a `mailto:mecanica@gospodinoff.com.uy?subject=...&body=...` URL (not a plain `#`). Confirm the address/phone/email are correct in the right-hand info block.

- [ ] **Step 5: Commit**

```bash
git add components/sections/contact.tsx app/page.tsx
git commit -m "feat: add Contact section with validated mailto submission"
```

---

### Task 10: Final assembly and full QA pass

**Files:**
- Modify: `app/page.tsx` (verify final order only — no new sections)

No new files. This task is a comprehensive pass confirming the whole page matches the approved spec end-to-end.

- [ ] **Step 1: Confirm final `app/page.tsx` section order**

```tsx
import { Hero } from "@/components/sections/hero";
import { QuickActions } from "@/components/sections/quick-actions";
import { BrandsStrip } from "@/components/sections/brands-strip";
import { ServicesIntro } from "@/components/sections/services-intro";
import { ServicesGrid } from "@/components/sections/services-grid";
import { PartsProducts } from "@/components/sections/parts-products";
import { QualityPolicy } from "@/components/sections/quality-policy";
import { TrustStats } from "@/components/sections/trust-stats";
import { About } from "@/components/sections/about";
import { Contact } from "@/components/sections/contact";

export default function Home() {
  return (
    <>
      <Hero />
      <QuickActions />
      <BrandsStrip />
      <section id="servicios" className="mx-auto max-w-6xl">
        <ServicesIntro />
        <ServicesGrid />
      </section>
      <PartsProducts />
      <QualityPolicy />
      <TrustStats />
      <About />
      <Contact />
    </>
  );
}
```

If it doesn't already match exactly, fix it now.

- [ ] **Step 2: Full type check, lint, and production build**

Run: `npx tsc --noEmit`
Expected: no errors.

Run: `npm run lint`
Expected: no errors.

Run: `npm run build`
Expected: build succeeds with no errors (this also catches issues `next dev` tolerates, like unused exports across the whole app).

- [ ] **Step 3: Manual pass — desktop (1440px and 1024px)**

With `npm run dev` running: click every header nav link (Servicios, Diagnóstico, Sintonización, Autolavado, Nosotros, Contacto) in order and confirm each scrolls to the correct section with no content hidden under the sticky header. Confirm no section has visibly broken spacing, overlapping text, or a placeholder box that ignores its declared aspect ratio. Confirm the footer's "Servicios" links and "Empresa" links also work.

- [ ] **Step 4: Manual pass — mobile (375px) and tablet (768px)**

Resize to 375px: confirm the hamburger menu opens/closes, closes on link click, the mobile action bar is pinned to the bottom and doesn't overlap the footer or contact form, and the `ServicesGrid` collapses to 1 column with no horizontal scroll anywhere on the page. Resize to 768px: confirm the grid moves to 2 columns and two-column split sections (ServicesIntro, PartsProducts, About, Contact) still read correctly — either still stacked or transitioning to side-by-side, with no cramped or clipped content.

- [ ] **Step 5: Re-verify the Contact form end-to-end**

Repeat Task 9 Step 4's checks once more in the fully assembled page, to confirm nothing later in the page (footer, mobile action bar) broke the form's layout or behavior.

- [ ] **Step 6: Commit**

```bash
git add -A
git commit -m "chore: final QA pass on Taller Gospodinoff frontend"
```
