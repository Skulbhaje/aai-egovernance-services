# aai-egovernance-services

A bilingual (Marathi and English), responsive, static service portal for AAISAHEB e-Governance Services in Alandi, Pune.

## Project structure

- `index.html` — semantic page structure, navigation, enquiry/feedback forms, Google Maps embed and logo favicon.
- `styles.css` — color tokens, page layouts, form styles, carousel, responsive media queries and accessibility styling.
- `data.js` — business settings, Marathi/English translation pairs, service catalog, featured service order, document guides and FAQ content.
- `app.js` — language switch, carousel, service search and filters, dialogs, validation and WhatsApp interactions.
- `assets/logo.webp` — the supplied business logo, used on-page and as favicon.

There are no external JavaScript frameworks, packages, build steps or API secrets. A standard static web server can serve the repository root. For local development, for example, run `python3 -m http.server 8000` and open `http://localhost:8000`.

## How to make changes

### Business details

Edit the visible phone numbers, contact links, Google Maps place and opening hours in `index.html`. The enquiry/feedback WhatsApp destination, email, and slideshow timing are in `SITE_CONFIG` at the top of `data.js`. The HTML email links also provide a fallback when JavaScript is unavailable.

The business supplied the achievement figures: 10,000+ registered rent agreements and 5,000+ Udyam registrations. Update the visible figures in the homepage milestones when appropriate.

### Services

In `data.js`, each service has a unique `id`, a `cat` (personal, business, rental or finance), a display `icon`, names and descriptions in both languages, a preliminary document checklist and search keywords. Add or edit entries in the shared `services` array. They automatically appear in the catalogue, service and document dropdowns.

Change `primeIds` to reorder which services are highlighted in the home-page slideshow. The current featured IDs are rent, shop, udyam, fssai and digital.

### Language

Translations use pairs in the form `["Marathi text", "English text"]`. Add a new translation to `dictionary` and attach its key to an HTML element using `data-t` or an input using `data-placeholder`.

### WhatsApp and Google

On submit, forms validate the visitor's input and open a pre-filled message for WhatsApp Business (+91 93595 14196). The visitor must press Send inside WhatsApp. There is no automatic WhatsApp Business API or website database. To add automatic delivery in future, a supported server-side messaging integration and account credentials are required.

Google Maps and Google reviews use the business listing place ID. Replace the place ID and matching embed query in the HTML if the Google listing changes. The map and WhatsApp rely on those third-party services.

### Validation

Run `node --check data.js` and `node --check app.js`. Open the site, switch language, test every slide, search/filter the catalogue, select documents and verify required-field validation. Check the Google map and contact links.

No sensitive identification numbers or OTPs should be entered in the forms. The website is an independent assistance centre, not an official government portal.

## Static hosting

This repository contains a complete buildless static website. Serve the repository root, or configure GitHub Pages to serve the root of the main branch. No credentials, hosting identifiers or API secrets are stored in the repository.
