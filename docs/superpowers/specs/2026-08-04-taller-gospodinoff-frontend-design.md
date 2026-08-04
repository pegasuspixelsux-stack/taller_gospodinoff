# Taller Gospodinoff — Frontend Design

**Date:** 2026-08-04
**Status:** Approved

## Overview

Build the marketing/informational frontend for Taller Gospodinoff, a multi-brand
automotive workshop in Punta del Este, Maldonado, Uruguay. The page's job is to
establish credibility (official Citroën status, specialized Renault/Nissan
service, 25+ years in the region) and drive a phone call or visit — there is no
transactional flow (no booking, no payment, no auth).

Structurally and rhythmically modeled on Citroën's own services page
(`https://www.citroen.fr/entretenir/services.html`): sticky top nav, full-bleed
hero with bold uppercase headline and a pill CTA, a persistent quick-action bar,
alternating text/image split sections, a card grid, and a multi-column footer.
The visual language (color, type, imagery) is original — not a Citroën reskin —
per the brand-safety decision below.

Product facts this design draws from live in `PRODUCT.md` at the repo root;
this document does not repeat them, only the decisions layered on top.

## Decisions from brainstorming

1. **Single page, anchored sections** — not separate routes per nav item. Matches
   the reference's actual structure and fits a local workshop's content volume.
2. **Contact form is UI-only** — client-side validation, no backend delivery yet.
   Submissions do not currently reach `mecanica@gospodinoff.com.uy`; wiring that
   up (e.g. via a Vercel Marketplace email provider) is explicitly out of scope
   for this pass and left as a documented follow-up.
3. **Original color palette, not Citroën red** — the shop is explicitly
   "Multimarcas" (Citroën/Renault/Nissan); using Citroën's exact red as the
   site's primary color would misleadingly read as a Citroën-branded property.
   Graphite/charcoal + off-white + one confident accent — steel-blue, chosen
   over amber for its precision/trust connotation and cleaner pairing with
   graphite — in the same high-contrast industrial spirit instead. Exact hex
   tokens are selected during implementation via the ui-ux-pro-max palette
   database; the hue commitment (steel-blue) is fixed by this spec.
4. **No fabricated testimonials.** `PRODUCT.md` records that no customer
   quotes, case studies, or reviews exist. The reference's "Clientes felices"
   idea is implemented as a stats/credentials band (years of experience,
   brands serviced, official status), not invented customer quotes. Real
   testimonials can replace or extend this later.

## Architecture

Componentized single-page composition. `app/page.tsx` renders section
components in order; no client-side routing beyond in-page anchors.

```
app/
  page.tsx                  — composes all sections in order
  layout.tsx                — root layout, fonts, metadata
  globals.css                — Tailwind v4 @theme tokens (color/type scale)

components/
  layout/
    Header.tsx               — sticky nav, mobile menu toggle (client)
    Footer.tsx                — mega-footer, multi-column
    MobileActionBar.tsx       — fixed bottom call/location/contact bar (mobile only)
  sections/
    Hero.tsx
    QuickActions.tsx          — 3-icon bar under hero (desktop echo of MobileActionBar)
    BrandsStrip.tsx           — Citroën/Renault/Nissan status badges
    ServicesIntro.tsx         — split block: official/specialized story
    ServicesGrid.tsx          — 4-card grid (Diagnósticos, Sintonización, Mantenimiento, Autolavado)
    PartsProducts.tsx         — split block: original parts + BlueChem
    QualityPolicy.tsx         — 3-column: Misión, Visión, Política de Calidad
    TrustStats.tsx            — credentials/stats band (replaces fabricated testimonials)
    About.tsx                 — trajectory + location context
    Contact.tsx                — split block: form (client) + address/phone/map placeholder
  ui/
    Button.tsx                 — primary/secondary/outline variants
    ServiceCard.tsx
    ImagePlaceholder.tsx       — labeled aspect-ratio placeholder box
    SectionHeading.tsx

lib/
  business.ts                 — single source of truth: name, phone, email,
                                 address, nav items, brand status line
```

### Data flow

All business/contact facts (phone, email, address, nav labels, status line)
are exported as typed constants from `lib/business.ts` and imported wherever
needed (Header, Footer, Hero, Contact, MobileActionBar). No fetching, no
server state — this is a fully static page (`app/page.tsx` needs no
`async`/data layer).

### Interactivity (client components)

- `Header`: mobile nav open/close state; scroll-position state for a shadow/
  background-solidify effect on the sticky bar.
- `MobileActionBar`: no state, just fixed positioning — but isolated as its
  own component so it can be hidden on desktop via CSS without touching Header.
- `Contact` form: controlled inputs, client-side validation (required fields,
  email format), inline error messages, disabled-while-invalid submit button.
  On submit, validated field values are assembled into a `mailto:` link
  (subject + body prefilled from the form) and opened via `window.location`,
  handing the message to the visitor's own email client addressed to
  `mecanica@gospodinoff.com.uy`. This is real, working delivery with no
  backend — it does not silently "succeed" without sending anything, and it
  does not require the email-integration follow-up to be honest. The
  secondary CTAs (phone, WhatsApp if added later) remain plain `tel:`/`mailto:`
  links elsewhere on the page.
- Anchor nav links: smooth scroll via CSS `scroll-behavior` (no JS scroll
  library needed).
- Card hover states: CSS transitions only, no JS.

### Error handling

Limited surface area (static content, one form):

- Contact form: inline validation errors per field, no silent failures.
- `ImagePlaceholder`: renders its label and dimensions even with no image
  prop supplied — never a broken `<img>` or blank box.
- No network calls exist in this pass, so no loading/error states beyond the
  form's own validation.

### Testing

No automated test suite for this static marketing page (YAGNI — no business
logic beyond form validation). Verification is:

- `tsc --noEmit` and `eslint` clean.
- Manual dev-server pass: desktop and mobile viewport, checking every anchor
  link scrolls to its section, the mobile menu opens/closes, the form
  validates and shows errors, and no layout breaks at common breakpoints
  (375px, 768px, 1024px, 1440px).

## Out of scope (explicit)

- Backend email delivery for the contact form.
- Real map embed (placeholder only, per the original brief).
- Real photography/logo assets (structured placeholders only, per the
  original brief).
- Multi-language support (Spanish only).
- CMS or any editable content source — all copy is hardcoded from
  `PRODUCT.md`/this spec.

## Open follow-ups (not blocking this build)

- Wire the contact form to a real email-delivery integration when the user
  wants that (would go through the Vercel Marketplace, per platform guidance).
- Replace the `TrustStats` band with real testimonials once the business
  supplies them.
- Replace placeholder imagery/logo once real assets exist.
