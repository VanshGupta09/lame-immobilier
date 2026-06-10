# Migration Report

## Source
- Primary source: `2026-06-09_4b6b92ad.zip`
- Extracted source kept untouched in `_source_export/`.
- Live URL supplied for verification: `https://lame-immobilier.fr/`.

## Pages Found In ZIP
- Home: `_source_export/Pages/*/home/index.html`
- Blog: `_source_export/Pages/*/blog/index.html`
- Mentions legales: `_source_export/Pages/*/mentions-legales/index.html`
- Notre Approche: `_source_export/Pages/*/Optimisez-la-vente-de-votre-bien-Orsay/index.html`

## Rebuilt Output
- `index.html`
- `pages/blog/index.html`
- `pages/mentions-legales/index.html`
- `pages/Optimisez-la-vente-de-votre-bien-Orsay/index.html`
- Root route aliases matching the live URL shape: `blog/`, `mentions-legales/`, `Optimisez-la-vente-de-votre-bien-Orsay/`
- `assets/css/`, `assets/js/`, `assets/images/`, `assets/fonts/`, `assets/icons/`
- `sitemap.xml`
- `blog.rss`

## Component Map
- Header/navigation: preserved from exported `FlexHeader` markup.
- Hamburger drawer: preserved markup with static fallback toggling in `assets/js/static-site.js`.
- Hero/content sections: preserved from exported page DOM and page CSS.
- Forms: preserved visually; Duda server submission endpoint removed and replaced with local success handling.
- Footer/contact/social widgets: preserved from export with local asset paths.

## Functionality Not Automatically Migrated
- Duda backend form delivery/captcha/autoresponder cannot run in a standalone static project. Forms now validate locally and show the exported success message.
- The navigation references `https://lame-immobilier.fr/privacy`, but no privacy page exists in the ZIP. It was not invented.
- External analytics/cookie scripts were removed from rebuilt HTML to avoid depending on Duda/third-party runtime for standalone operation.
