# Ishani Personal Website – How to Edit

## 1) Install
Open the folder in VS Code. Install the **Live Server** extension (Ritwick Dey). Right‑click `index.html` → **Open with Live Server**.

## 2) What to edit
- **Text, links, images:** `scripts/config.js`
- `hero.name`, `hero.subtitle`, `hero.links` (LinkedIn/Instagram)
- `hero.backgroundImage`, `gallery.images` (carousel)
- `education` entries and `experiences` (copy + paste existing objects)
- `contact.email`, `contact.linkedin`
- **Colors/fonts:** `styles/variables.css`
- Toggle Carnegie palette: set `branding.useCarnegieVariant = true` in `config.js`.
- **Logos & images:** put files in `assets/images/...` and update paths in `config.js`.

## 3) Recommended assets
- `assets/images/hero.jpg` – wide hero background (≥1920×1080)
- `assets/images/gallery-bg.jpg` – optional background for page 2
- `assets/images/carousel-1.jpg`, `carousel-2.jpg`, ... – landscape showcase images
- `assets/images/school-logos/*.png` – small school logos (48–64px)
- `assets/images/company-logos/*.png` – company logos
- `assets/icons/linkedin.svg`, `assets/icons/instagram.svg`

## 4) Notes
- Light/Dark is stored in the browser (localStorage).
- Scroll snapping: each page fills the viewport; chips on Page 2 jump to sections on Page 3.
- All components are accessible (alt text, aria labels, focus outlines).