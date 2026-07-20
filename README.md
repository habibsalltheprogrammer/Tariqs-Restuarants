# Tariq's Resort & Restaurant — Website

A multi-page marketing site for Tariq's Resort & Restaurant, an eco-conscious garden retreat at Hawa's Cove, Rosint, Lungi, Sierra Leone — 9 minutes from Freetown International Airport.

Built with plain HTML, CSS and JavaScript. No build step, no framework, no dependencies to install.

## File structure

```
tariqs-resort/
├── index.html        Home — hero, story teaser, bungalow teaser, guest voices, CTA
├── about.html         Full story + timeline
├── stays.html          Bungalow types, inclusions, nightly rates
├── amenities.html      Restaurant/bar, pools, conference house, shuttle
├── gallery.html        Illustrated garden gallery + nearby attractions
├── contact.html        Contact details, map, reservation form
├── styles.css          Shared design system (colors, type, layout, components)
├── script.js           Shared behavior (nav, reveal animations, plane path, form)
└── README.md           This file
```

Every page links to the same `styles.css` and `script.js`, so a change to either file updates the whole site at once.

## Running it locally

No server or build tools required. Two options:

1. **Just open it.** Double-click `index.html` and it opens in your browser. All internal links (`about.html`, `stays.html`, etc.) work directly off the filesystem.
2. **Serve it** (recommended if you add more assets later, e.g. real photos), from inside the `tariqs-resort` folder:
   ```bash
   python3 -m http.server 8000
   ```
   Then visit `http://localhost:8000`.

## Publishing it

The folder is a static site, so it can go on any static host as-is:

- **Netlify / Vercel** — drag the `tariqs-resort` folder into the dashboard, or connect a Git repo.
- **GitHub Pages** — push the folder to a repo and enable Pages on the `main` branch.
- **Any shared hosting / cPanel** — upload the folder contents into `public_html` (or the resort's existing hosting root).

If you host it under a custom domain, no code changes are needed — all links are relative.

## What's already wired up

- **Phone / WhatsApp**: `tel:+23278764848`, `tel:+13015186170`, and `https://wa.me/23278764848` links are live throughout the site and in the floating WhatsApp button.
- **Reservation form** (`contact.html`): currently client-side only — submitting shows a confirmation message but doesn't send anywhere yet. See "Connecting the form" below.
- **Active nav highlighting**: `script.js` detects the current page filename and highlights the matching nav link automatically.
- **Scroll-reveal animations**: any element with class `reveal` fades/slides in once it enters the viewport (via `IntersectionObserver`).
- **Reduced motion**: all animations are disabled automatically for visitors with "reduce motion" set at the OS level.

## Connecting the reservation form

Right now `#resForm` in `contact.html` just shows a success message locally (see the bottom of `script.js`). To actually receive requests, wire it to one of:

- **Formspree / Getform / Basin** (no backend needed) — point the form's `action` at the service's endpoint and keep `method="POST"`.
- **A simple backend** (Node/PHP/etc.) — replace the `e.preventDefault()` handler in `script.js` with a real `fetch()` POST to your endpoint.
- **Email directly** — simplest option, `mailto:` on the form action, though this opens the guest's own email client rather than sending silently.

## Customizing

- **Colors, type, spacing**: all defined once at the top of `styles.css` under `:root` (`--ink-tide`, `--cove-green`, `--sun-coral`, `--sand`, `--shell`, `--charcoal`). Changing a value there updates it site-wide.
- **Copy**: each page's text lives directly in its HTML file — no CMS or data file to edit separately.
- **Real photography**: the garden/room imagery is currently illustrated SVG (no stock or scraped photos were used). To swap in real photos, replace the `<svg>...</svg>` blocks inside `.g-tile`, `.about-figure`, and `.map-embed` with `<img src="...">` tags, and add the image files alongside the HTML.
- **Adding a page**: copy any existing page as a template, keep the `<nav>` and `<footer>` blocks identical (for consistent navigation), update the `data-page` value in the nav to match the new filename, and add a link to it from the other pages' nav/footer.

## Notes

- No analytics, cookies, or tracking scripts are included.
- No external dependencies besides Google Fonts (Fraunces, Inter, IBM Plex Mono), loaded via CDN `<link>` tags in each page's `<head>`.
