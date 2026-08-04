# Images

Drop real photos/logos/assets here (e.g. `hero-fachada.jpg`, `logo-citroen.svg`).

Every image slot on the site currently renders a labeled `ImagePlaceholder`
(see `components/ui/image-placeholder.tsx`) instead of a real `<img>`, per
the approved design spec — no external image URLs, structured placeholders
only. When real assets are ready, swap the matching `ImagePlaceholder` for
a Next.js `<Image src="/images/..." .../>` using the file placed here.

**Needed now:** `hero-fachada.jpg` — the workshop facade photo, already
wired into `components/sections/hero.tsx` as the hero background. The file
itself isn't here yet (see the code review conversation); drop it in this
folder under that exact name and the hero will pick it up with no further
code changes.
