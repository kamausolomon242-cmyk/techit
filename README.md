# techit.

Demonstration tech shop. Plain HTML, CSS and JavaScript modules; no build step.

## Run it
Modules do not load from a double-clicked file, so use a local server:
- VS Code: install "Live Server", then right-click `index.html` > Open with Live Server
- or, in this folder: `python -m http.server 8000`, then visit http://localhost:8000

## Structure
    *.html              one semantic page each
    css/                tokens, base, layout, components, pages, motion
    js/config.js        shop name, contacts, navigation
    js/data/            products and payment methods
    js/store/           cart and account state (no DOM)
    js/ui/              reusable interface pieces
    js/pages/           one small entry file per page

## Common changes
- New product: add one line in `js/data/products.js` and a `.webp` image in `assets/img/`.
- New payment method: add one object in `js/data/payment-methods.js`.
- Colours, fonts, spacing: `css/tokens.css`.
- Contacts: `js/config.js`, plus the static text in `contact.html`.
- Shop name: `js/config.js`, plus the headings and page titles in the HTML.

## Before going live
Needs a server for accounts, orders, contact messages and M-Pesa (Safaricom Daraja API).
Never keep API keys in front-end code. Replace sample products, prices and contacts.

Font: Plus Jakarta Sans (licence in assets/fonts).
