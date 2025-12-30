# Ishani Personal Website – Quick Edit Guide

## Run locally
- From the project root: `python3 -m http.server 5500` then open `http://localhost:5500/` (Ctrl+C to stop).
- Or use VS Code Live Server: right-click `index.html` → **Open with Live Server**.

## What to edit
- Primary content/config: `scripts/config.js`
  - `hero.name`, `hero.subtitle`, `hero.backgroundImage`
  - Optional portrait: set `hero.fullBodyImage` (e.g., `assets/images/hero-portrait.jpg`) or leave `''` to hide.
  - `hero.links` and `contact` URLs/emails
  - `gallery.backgroundImage`, `gallery.images`
  - `education` and `experiences` arrays (copy existing objects as templates)
  - `branding.useCarnegieVariant = true` to switch to the Carnegie red palette
- Styling tokens (colors, fonts, spacing): `styles/variables.css`
- Layout/components: `styles/base.css`, `styles/components.css`

## Assets and paths
- Backgrounds and carousel: `assets/images/hero.jpg`, `gallery-bg.jpg`, `carousel-*.jpg`
- Logos: `assets/professional-logos/*.png` (citi, pg, cmu, hbs, exxonmobil, timken, etc.)
- Social icons: `assets/icons/linkedin.svg`, `assets/icons/instagram.svg`
- Add new files to those folders and update paths in `scripts/config.js` if names differ.

## Notes
- Light/dark preference is stored in the browser (localStorage).
- Scroll snapping is gentle (`proximity`); page chips on the gallery page jump to sections below.
- Portrait and top CTA buttons are optional; only the round social icons remain by default.
