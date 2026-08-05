# Images

Drop real photos/logos/assets here (e.g. `logo-citroen.svg`).

Every remaining image slot on the site renders a labeled `ImagePlaceholder`
(see `components/ui/image-placeholder.tsx`) instead of a real `<img>`, per
the approved design spec — no external image URLs, structured placeholders
only. When a real asset is ready, swap the matching `ImagePlaceholder` for
a Next.js `<Image src="/images/..." .../>` using the file placed here.

**`hero-fachada.png`** — the real workshop facade photo, already in use as
the Hero background (`components/sections/hero.tsx`). Re-export at ≥1920px
wide if a sharper large-display render is ever needed; the current file is
1376×768.
