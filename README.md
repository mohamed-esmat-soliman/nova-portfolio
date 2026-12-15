# Portfolio site

> Learning build, written with help while studying front-end development. Not original production work.

A single-page personal portfolio for Mohamed Ahmed Esmat, built with plain **HTML, CSS and
JavaScript**. No framework, no build step, no dependencies. The page has a hero, an about section,
project cards, a skills list and a contact form.

**Live site:** https://mohamed-esmat-soliman.github.io/nova-portfolio/

## How to run

Clone or download the folder, then either open `index.html` directly, or serve it locally:

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

There is nothing to install and no build step.

## Features

- Hero, about, projects, skills and contact sections on one page.
- Project cards rendered from a small data array in `main.js`, so adding a project means adding one object.
- Light and dark theme that follows the system preference on the first visit and remembers your choice after.
- Mobile navigation that closes on Escape or on a link tap.
- Sections fade in on scroll with `IntersectionObserver`, and the nav highlights the section you are reading.
- Contact form validated in JavaScript; on submit it opens the visitor's mail app with the message prefilled.

## Concepts it covers

- Semantic HTML: landmarks, headings, a skip link
- CSS custom properties for theming, `color-mix()`, `clamp()` for fluid type
- CSS Grid and Flexbox, with breakpoints at 860px and 640px
- Rendering lists from data with `document.createElement`
- `localStorage` for the theme, with `prefers-color-scheme` as the first-visit default
- `IntersectionObserver` for scroll reveals and nav highlighting
- Form validation with regular expressions and accessible error messages (`role="alert"`)
- `mailto:` composition with encoded subject and body
- `prefers-reduced-motion` support

## Files

```
index.html   page structure
styles.css   theme variables, layout, responsive rules
main.js      project data, theme, nav, reveals, form validation
```

## Note on how this was made

This is a **learning build**, written with help while studying front-end development. It is not
original production work. The content about Mohamed is accurate; the code is here to be read.
