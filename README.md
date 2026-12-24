# BON-ARC Architects & Urban Designs Website

Responsive portfolio website with neatly separated HTML, CSS, JavaScript, and assets.

## Folder Structure
- `index.html` — Semantic page markup
- `css/styles.css` — Theme variables, drafting grid, layout, and mobile responsive rules
- `js/main.js` — Centralised config (`BONARC_CONFIG`), hero slider, project filtering, modal, mobile menu, and form validation
- `assets/bon-arc-logo.svg` — Editable placeholder SVG logo
- `assets/README.txt` — Checklist of project image filenames to drop in from your PDF profile

## Quick Customisation
1. **Swap the logo:** Replace `assets/bon-arc-logo.svg` or update `data-logo-src` in `index.html` and `BONARC_CONFIG.logoSrc` in `js/main.js`.
2. **Add project images:** Save your exported renders in `assets/` matching the filenames listed in `assets/README.txt`.
3. **Wire the contact form:** Connect `#contactForm` in `js/main.js` to your backend endpoint, Formspree, or EmailJS.
