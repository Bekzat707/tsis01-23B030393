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
- **Final refactored `src/` upload (`styles.css` & `app.js` fixes) & live verification:** `2026-12-05` (uploaded to InfinityFree `htdocs/` and verified across browsers and peer desktop/mobile testing; `T-12` **PASS**).

## Screenshots
- Final content deployment (desktop, `2026-12-03`):
  - [deploy_final_kk.png](evidence/deploy_final_kk.png) — Kazakh view on `23b030393.freedev.app`
  - [deploy_final_en.png](evidence/deploy_final_en.png) — English view on `23b030393.freedev.app`
  - [deploy_final_ru.png](evidence/deploy_final_ru.png) — Russian view on `23b030393.freedev.app`
- Live post-refactor & independent peer testing (`2026-12-05`):
  - [peer-test-01.png](evidence/peer-test-01.png) — peer review & desktop/KK/EN timer screenshots on `23b030393.freedev.app`
  - [peer-test-02.png](evidence/peer-test-02.png) — peer review mobile (`Work 00:29`) & desktop (`Rest 00:03`) screenshots
- Prototype deployment (`2026-12-03`):
  - [deploy_prototype_en.jpg](evidence/deploy_prototype_en.jpg), [deploy_prototype_ru.jpg](evidence/deploy_prototype_ru.jpg), [deploy_prototype_kk.jpg](evidence/deploy_prototype_kk.jpg), [deploy_prototype_mobile.jpg](evidence/deploy_prototype_mobile.jpg)

## Checks on hosted site
- **Observed from `docs/evidence/deploy_final_*.png` & `docs/evidence/peer-test-*.png` (`2026-12-03` & `2026-12-05`):**
  - Site loads over HTTPS at `https://23b030393.freedev.app` with zero 404 errors and zero `http://` assets (`T-12` **PASS**).
  - Kazakh, Russian, and English Cyrillic/Kazakh characters render properly without encoding issues.
  - School No. 139, all three completed subjects, interval timer (`Work`/`Rest` countdown), and mobile navigation work on both desktop and mobile devices (`T-10`, `T-12` **PASS**).

## Hosting limitations
- Static file hosting only (`htdocs`); no server-side runtime, mail relay, or custom backend API (contact handled via Telegram `@nnnulllback`).
- Free InfinityFree subdomain (`freedev.app`) may exhibit occasional cold-start latency or browser cache persistence after file uploads.
- Relies on browser `fetch()` over HTTP/HTTPS; opening `src/index.html` directly via `file://` blocks JSON `fetch()` due to browser CORS policy.
