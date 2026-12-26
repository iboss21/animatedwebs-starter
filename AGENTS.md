# For AI coding tools

Each folder in `templates/` is one complete website in a single `index.html`: HTML, CSS and JavaScript together, no build step.

- Start a site with `node new.mjs <template> <folder>`, then edit the copy. Leave `templates/` unchanged.
- Colours and fonts are CSS variables in `:root` near the top of the file. Change those first.
- The brands, people, prices and figures in the templates are invented. Replace every one with the owner's real facts, and ask when a fact is missing.
- Keep the `prefers-reduced-motion` branches: visitors who turn motion off get a still page.
- Check the result at 1440 and 390 pixels wide, with the browser console open.
- `starlane-synthwave-terrain` loads three.js 0.170.0 from jsDelivr, so it needs a network connection. The others use the browser's own WebGL2, canvas and DOM.
- All four load their typefaces from Google Fonts. Host the font files yourself if the site must not contact Google.
