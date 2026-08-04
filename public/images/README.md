# Images

Drop real photos/logos/assets here (e.g. `fachada.jpg`, `logo-citroen.svg`).

Every image slot on the site currently renders a labeled `ImagePlaceholder`
(see `components/ui/image-placeholder.tsx`) instead of a real `<img>`, per
the approved design spec — no external image URLs, structured placeholders
only. When real assets are ready, swap the matching `ImagePlaceholder` for
a Next.js `<Image src="/images/..." .../>` using the file placed here.
