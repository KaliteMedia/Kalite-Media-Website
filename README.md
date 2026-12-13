# Kalite Media Website

Static one-page site: `index.html`, `js/main.js`, `css/styles.css`, and `images/`.

## Editing styles

The stylesheet is built with Tailwind CSS. If you add new Tailwind classes to
`index.html` or edit `src/input.css`, rebuild the CSS:

    npm install        # first time only
    npm run build:css

Then commit the updated `css/styles.css`.

## Before going live

- Replace `https://www.YOUR-DOMAIN.com` with your real domain in `index.html`, `robots.txt`, and `sitemap.xml`.
- Connect a form service: see the CONTACT FORM SETUP note in `index.html`.
