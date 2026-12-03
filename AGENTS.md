# Agent instructions

## Scope
Build and maintain TSIS #01: a static personal website for KBTU student `23B030393` structured as a single workout session (Warm-up = intro, Main set = education/subjects, Accessory set = activities/projects + interval timer, Cool-down = plans/contact/privacy).
- Stack: HTML, CSS, vanilla JavaScript only (no backend, no frameworks).
- Languages: Kazakh (`kk`), Russian (`ru`), English (`en`).
- Hosting: InfinityFree (static files uploaded to `htdocs`, HTTPS only).
- Privacy: exclude phone numbers, home addresses, grades, tokens, and any private data.

## Commands
Run the site locally from `src/`:
```bash
python3 -m http.server 8000 --directory src
```
Open `http://localhost:8000` in a browser.

Local verification checks:
```bash
# Validate i18n JSON files
python3 -m json.tool src/i18n/kk.json >/dev/null
python3 -m json.tool src/i18n/ru.json >/dev/null
python3 -m json.tool src/i18n/en.json >/dev/null

# Ensure no insecure http:// URLs or assets exist in src/
grep -rn "http://" src/
```

## Conventions
- **HTML & metadata:** Use semantic HTML5 elements (`header`, `nav`, `main`, `section`, `footer`), `<meta charset="utf-8">`, a responsive `viewport` meta tag, and a meaningful `<title>`.
- **i18n separation:** Store all UI copy separately from HTML markup in `i18n/kk.json`, `i18n/ru.json`, and `i18n/en.json` (inside `src/`).
- **Required attributes & test IDs:**
  - Language switcher buttons: `data-testid="lang-kk"`, `data-testid="lang-ru"`, `data-testid="lang-en"`.
  - Mobile menu toggle button: `data-testid="menu"`.
  - Update `<html lang="...">` on every language switch (`kk`, `ru`, `en`).
  - Section identifiers via `data-section`: `intro`, `education`, `subjects`, `activities`, `projects`, `plans`, `contact`, `privacy`.
- **Accessibility & responsiveness:** Provide descriptive `alt` text on every image; ensure zero horizontal scroll at `375 px` viewport width.
- **Security & assets:** No `http://` assets or external links; no secrets, credentials, or private data in the repository.
- **Commits:** Follow `type: short description` (e.g., `feat: add interval timer`, `docs: update README`).

## Acceptance criteria
Source of truth: requirement IDs in [docs/requirements.csv](docs/requirements.csv) (`FR-01`–`FR-10`, `NFR-01`–`NFR-06`, `US-01`–`US-06`, `AC-01`–`AC-08`).
- [ ] **FR (`FR-01`–`FR-10`):** All workout sections (`intro`, `education`, `subjects`, `activities`, `projects`, `plans`, `contact`, `privacy`) render cleanly; interval timer (`FR-10`) works; `kk`/`ru`/`en` switching updates all visible text from `i18n/*.json` and updates `<html lang>`.
- [ ] **NFR (`NFR-01`–`NFR-06`):** Pure static HTML/CSS/JS; no `http://` assets; HTTPS-only hosting on InfinityFree; no secrets or private data (phone/address/grades); `< 1 MB` weight; `localStorage` language persistence in `try/catch`.
- [ ] **US (`US-01`–`US-06`):** Semantic markup; `alt` text on any images; responsive layout with no horizontal scroll at `375 px`; working mobile menu (`data-testid="menu"`).
- [ ] **AC (`AC-01`–`AC-08`):** Required `data-testid` (`lang-kk`, `lang-ru`, `lang-en`, `menu`) and `data-section` hooks are present; `<meta charset="utf-8">`, viewport meta, and meaningful `<title>` are set; [docs/tests.csv](docs/tests.csv) checks verified.

- Public repository: no secrets or private data.
- All hosting platforms, URLs and assets use HTTPS.
