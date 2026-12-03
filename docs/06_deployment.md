# Deployment and launch

## Hosting platforms (all must use HTTPS)
- **InfinityFree:** Free static web hosting (`htdocs/` directory) with free subdomain and HTTPS enabled.
- **GitHub:** Public source repository hosting (`https://github.com/Bekzat707/tsis01-23B030393`).

## Public URL
- `https://23b030393.freedev.app`

## Release tag
- `v1.0` (final release tag on GitHub pointing to the submitted `HEAD` commit).

## Launch date
- **Prototype & content deployment:** `2026-12-03` (verified by screenshots in `docs/evidence/`).
- **Final refactored `src/` upload (`styles.css` & `app.js` fixes):** `TODO` — upload updated `src/` contents to InfinityFree `htdocs/` after pulling final commit and verify live URL.

## Screenshots
- Final content deployment (desktop, `2026-12-03`):
  - [deploy_final_kk.png](evidence/deploy_final_kk.png) — Kazakh view on `23b030393.freedev.app`
  - [deploy_final_en.png](evidence/deploy_final_en.png) — English view on `23b030393.freedev.app`
  - [deploy_final_ru.png](evidence/deploy_final_ru.png) — Russian view on `23b030393.freedev.app`
- Prototype deployment (`2026-12-03`):
  - [deploy_prototype_en.jpg](evidence/deploy_prototype_en.jpg), [deploy_prototype_ru.jpg](evidence/deploy_prototype_ru.jpg), [deploy_prototype_kk.jpg](evidence/deploy_prototype_kk.jpg), [deploy_prototype_mobile.jpg](evidence/deploy_prototype_mobile.jpg)

## Checks on hosted site
- **Observed from `docs/evidence/deploy_final_*.png` & `deploy_prototype_mobile.jpg`:**
  - Site opens at `23b030393.freedev.app` with HTTPS lock icon in Chrome and Safari mobile.
  - Kazakh, Russian, and English Cyrillic/Kazakh characters render properly without encoding issues.
  - School No. 139 and all three completed subjects render in all three languages.
- **Pending live verification after final `htdocs` upload (`T-12`):**
  - `TODO`: After uploading the refactored `src/styles.css` and `src/app.js`, open `https://23b030393.freedev.app` in Chrome/Safari to confirm HTTP `200` for `styles.css`, `app.js`, and `i18n/{kk,ru,en}.json` (zero 404s) and test the interval timer + `375 px` mobile layout on the live host.

## Hosting limitations
- Static file hosting only (`htdocs`); no server-side runtime, mail relay, or custom backend API (contact handled via Telegram `@nnnulllback`).
- Free InfinityFree subdomain (`freedev.app`) may exhibit occasional cold-start latency or browser cache persistence after file uploads.
- Relies on browser `fetch()` over HTTP/HTTPS; opening `src/index.html` directly via `file://` blocks JSON `fetch()` due to browser CORS policy.
