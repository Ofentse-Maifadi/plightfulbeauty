# Plightful Beauty

A static, single-page salon website built with vanilla HTML, CSS, and JavaScript. There is no build step, backend, database, or package installation.

## Files

- `index.html` — semantic page content and booking form
- `style.css` — responsive visual system and layout
- `script.js` — local date constraint, service selection, and mailto booking handoff
- `assets/` — the supplied salon photo and a crop of the PB studio sign
- `manus-routes.json` — the Webdev preview route manifest

## Local preview

From the project directory, run `python3 -m http.server 3000 --bind 0.0.0.0`, then visit the local server in a browser.

## Deploy to Vercel

Import the repository into Vercel and use the project root. No framework preset, build command, or output directory is required; Vercel can serve `index.html` and its adjacent assets as a static site. Push the project to a Git repository first if it is not already connected.

## Before publishing

The supplied brief did not include a salon email address, phone number, social profile URLs, or approved service rates. Replace the demo email (`hello@plightfulbeauty.co.za`) in `script.js` and `index.html`, the demo phone number and social profile destinations in `index.html`, and the illustrative starting prices in `index.html` with the salon's confirmed details. The booking form opens a prefilled email draft; it does not send automatically or confirm appointment availability.
