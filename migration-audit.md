# Migration Audit

## Scope
- Compared current generated project against `_source_export/` and live pages fetched from `https://lame-immobilier.fr/`.
- ZIP remains authoritative for exported pages: home, blog, mentions-legales, and Optimisez-la-vente-de-votre-bien-Orsay.
- Live site was used to identify pages and behavior missing from the ZIP.

## Missing Pages
- `privacy` is missing from the generated standalone site.
- The ZIP does not contain a privacy page, but every exported navigation menu links to `https://lame-immobilier.fr/privacy`, and the live site returns `200` for `/privacy`.

## Missing Assets
- No missing local assets were found for existing generated pages.
- Privacy page assets are not yet migrated because the page itself is missing.

## Missing Links
- Navigation still points to the external live privacy URL instead of a local standalone `/privacy/` route.
- Root and `pages/` route aliases exist for exported pages, but the sitemap does not include `/privacy/`.

## Missing JS Functionality
- Generated pages load only `/assets/js/desktop.js`; exported tablet/mobile variants load device-specific `tablet.js` and `mobile.js`.
- Duda runtime bundles are present in `assets/js`, but the generated pages removed the cookie script and analytics script without adding a local cookie notice replacement.
- Static fallback JS currently handles forms and a basic hamburger toggle, but does not fully cover:
  - sticky header class handling,
  - adaptive device script selection,
  - local privacy/cookie notice behavior,
  - robust drawer open/close behavior for all hamburger controls.

## Missing Forms
- Duda backend form submission, captcha, and autoresponder cannot run standalone.
- Existing generated fallback validates and shows the exported success state, but it does not persist submissions or send email.

## Missing Animations
- Exported pages contain viewport animation attributes and runtime modules for element transitions, parallax, scroll timelines, anchors, and pagination.
- The current pages still include Duda runtime markup but only desktop bootstrapping, so tablet/mobile animation behavior may not match the export.

## Missing Responsive Behaviors
- The export has separate desktop, tablet, and mobile HTML/CSS variants for every page.
- Current generated pages are based on desktop HTML and desktop page CSS only.
- Missing page-specific tablet/mobile CSS files:
  - home tablet/mobile style
  - blog tablet/mobile style
  - mentions-legales tablet/mobile style
  - Optimisez-la-vente-de-votre-bien-Orsay tablet/mobile style
- Current generated pages do not load global `mobile.css` for mobile breakpoints.

## Missing SEO Elements
- Existing exported SEO metadata is present but text encoding is corrupted in generated HTML (`Ã`, `Â`, and similar mojibake in French text and meta tags).
- Home canonical still points to the Duda export URL path `/site/4b6b92ad/home` instead of standalone root `/`.
- Sitemap is missing `/privacy/`.

## Other Issues Found
- French text/title attributes in generated pages are mojibake due to an earlier read/write encoding pass.
- Privacy/cookie functionality is externally hosted on the live Duda site; standalone project needs a local replacement to avoid relying on Duda/third-party runtime.

## Post-Fix Validation
- Added local `privacy/` and `pages/privacy/` routes from the live page, with local CSS/image references.
- Regenerated exported pages from UTF-8 sources; mojibake checks now pass on root route pages.
- Added desktop/tablet/mobile page CSS files and media-gated stylesheet loading.
- Added `assets/js/device-runtime.js` to load desktop/tablet/mobile exported runtime bootstrap based on viewport width.
- Added local form, hamburger, anchor-scroll, sticky-state, and cookie-notice fallbacks in `assets/js/static-site.js`.
- Local route smoke test returns `200` for `/`, `/blog/`, `/mentions-legales/`, `/Optimisez-la-vente-de-votre-bien-Orsay/`, `/privacy/`, matching `pages/` aliases, `sitemap.xml`, and `blog.rss`.
- HTML and CSS asset scans found no missing local asset references.
- Internal root-route link scan found no broken internal links.
- Headless Chrome loaded all five root routes with exit code `0` and no obvious browser-load error output.
