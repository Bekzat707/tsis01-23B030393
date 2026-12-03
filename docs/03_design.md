# Design

## Sitemap and wireframes
- **Sitemap:** [sitemap.mmd](diagrams/sitemap.mmd) — single-page `index.html` mapping the 8 content sections and interval timer to four workout stages (`Warm-up`, `Main set`, `Accessory set`, `Cool-down`).
- **Desktop wireframe (`>= 1024 px`):** [wireframe_desktop.md](diagrams/wireframe_desktop.md) — sticky header with stage links and language buttons, two/three-column grid sections, full-width interval timer, and footer.
- **Mobile wireframe (`375 px`):** [wireframe_mobile.md](diagrams/wireframe_mobile.md) — single-column stack with zero horizontal scroll, language buttons, and collapsible menu toggle (`data-testid="menu"`).

## UML diagrams
- **Language switch sequence:** [sequence_language_switch.mmd](diagrams/sequence_language_switch.mmd) — shows visitor click (`data-testid="lang-ru"`), JS i18n loader fetching `i18n/ru.json`, updating DOM text, `<html lang>`, `<title>`, and `localStorage` in `try/catch`.
- **Component diagram:** [component.mmd](diagrams/component.mmd) — shows InfinityFree static hosting (`htdocs`, HTTPS), `index.html`, `styles.css`, `app.js` (i18n loader + timer module), `i18n/{kk,ru,en}.json`, and `localStorage`.

## Architecture and page structure
Pure static frontend hosted in InfinityFree `htdocs` over HTTPS (`NFR-03`, `NFR-04`, `NFR-06`), with zero external frameworks:
- `src/index.html`: semantic HTML5 shell (`<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`), `<meta charset="utf-8">`, responsive `viewport` meta, and translatable `<title>`.
- `src/styles.css`: mobile-first responsive CSS (flexbox/grid), `375 px`-safe layout with no horizontal overflow (`NFR-01`), accessible focus rings, and sufficient color contrast (`NFR-02`).
- `src/app.js`: vanilla JS organizing two small modules:
  1. **i18n Loader:** fetches `i18n/{kk,ru,en}.json`, hydrates DOM text and `aria-*` labels, updates `<html lang>` and `<title>`, and persists language choice.
  2. **Interval Timer Module:** placed inside the `activities` section (**Accessory set** stage); manages work/rest/rounds inputs, integer bounds validation (`NFR-04`, `AC-07`), countdown state (`Start` / `Pause` / `Reset`, `FR-10`, `AC-06`), and live phase updates.
- `src/i18n/{kk,ru,en}.json`: separated UI and content dictionaries (`NFR-06`).

### Page sections (`data-section` mapping)
| Workout stage | `data-section` | Purpose |
| --- | --- | --- |
| Warm-up | `intro` | Short owner intro and session-style overview (`FR-03`) |
| Main set | `education` | KBTU, Information Technology, enrolled 2023 (3rd year), School No. 139 (`FR-04`) |
| Main set | `subjects` | 3 completed subjects (Algebra, Informatics, Physics) with 1-line descriptions (`FR-05`) |
| Accessory set | `activities` | Training hobby (since age 7, gym 3x/week), Spartak achievement (`FR-06`) + **Interval Timer** (`FR-10`) |
| Accessory set | `projects` | Safe public project list ("This personal portfolio website") (`FR-07`) |
| Cool-down | `plans` | Future study/career plans in business or IT (`FR-08`) |
| Cool-down | `contact` | Public Telegram `@nnnulllback` link (`FR-09`, `AC-05`) |
| Cool-down | `privacy` | Short privacy notice: no tracking, phone, address, grades, or PII (`FR-09`, `NFR-04`) |

### Interval timer accessibility (`NFR-02`)
- **Live announcements:** A dedicated `aria-live="polite"` status region announces phase changes (e.g., work started, rest started, paused, reset, workout complete) without interrupting screen readers every second.
- **Form semantics & validation:** Explicit `<label for="...">` elements for Work (s), Rest (s), and Rounds; invalid input displays a translated error message linked via `aria-describedby` (`AC-07`, `NFR-04`).
- **Keyboard & contrast:** Native `<button>` controls (`Start`, `Pause`, `Reset`) with visible `:focus-visible` outlines and WCAG AA text/control contrast.

## Navigation
- **Desktop (`>= 768 px`):** Sticky top `<header>` with `<nav>` anchor links (`#intro`, `#education`, `#subjects`, `#activities`, `#projects`, `#plans`, `#contact`, `#privacy`) grouped by workout stage, plus inline language buttons (`data-testid="lang-kk"`, `lang-ru`, `lang-en`).
- **Mobile (`375 px`):** Compact `<header>` showing brand title, language buttons, and a menu toggle button (`data-testid="menu"`, `aria-expanded`, `aria-controls`). Tapping the button opens/closes the vertical navigation drawer; selecting a section link or pressing `Escape` closes it.

## Language switching
1. Language buttons (`data-testid="lang-kk"`, `data-testid="lang-ru"`, `data-testid="lang-en"`) remain visible in the header at all viewports for one-click switching (`FR-01`, `NFR-05`).
2. Clicking a button loads `i18n/<lang>.json` via `fetch()` (with in-memory cache per session to avoid repeat network requests).
3. The loader updates all `[data-i18n]` elements, translated `aria-label` / placeholder attributes, active timer phase/error strings, `<html lang="<lang>">`, and `<title>` (`FR-02`, `AC-01`, `AC-02`).
4. Initial load checks `localStorage` first, falling back to a default locale if none is saved or storage is unavailable.

## Storage
- **Scope:** `localStorage` stores **only** the selected language code (`"kk"`, `"ru"`, or `"en"` under a key such as `"lang"`). No personal data, analytics, or timer logs are persisted (`NFR-04`, `NFR-05`).
- **Error handling:** Every `localStorage.getItem` and `localStorage.setItem` call is wrapped in `try { ... } catch (e) { ... }` so restricted privacy modes or disabled storage fall back cleanly without breaking rendering or language switching.

## Design decisions and trade-offs
- **D1: Single-page layout with anchored sections vs multi-page**
  - **Choice:** Single-page `index.html` with anchored workout-stage sections (`#intro` through `#privacy`).
  - **Benefits:** Fits the continuous "one workout session" metaphor, keeps total HTTP requests and page transitions minimal for fast `< 3 s` / `< 1 MB` loading on free InfinityFree hosting (`NFR-03`), eliminates duplicated header/footer/i18n boilerplate across multiple HTML files, and preserves timer state while browsing sections.
  - **Trade-offs:** All eight sections live in one document, requiring concise copy and clear visual stage dividers so mobile scrolling (`375 px`) stays comfortable (`NFR-01`, `US-06`). Reversing to separate pages later is straightforward because sections already have distinct `data-section` blocks.
- **D2: Translations stored in JSON files (`i18n/kk.json`, `ru.json`, `en.json`) fetched at runtime vs inline translated text in HTML**
  - **Option A — JSON files (`i18n/kk.json`, `ru.json`, `en.json`) fetched at runtime:**
    - **Advantages:** Keeps copy strictly separated from HTML markup (`NFR-06`), keeps `index.html` clean and maintainable, makes `kk`/`ru`/`en` review and key-parity checks straightforward, and loads only the active language dictionary first (`NFR-03`).
    - **Disadvantages:** Requires serving over HTTP/HTTPS (cannot `fetch()` local JSON over `file://` due to browser CORS restrictions), adds an asynchronous network request on switch (mitigated by in-memory caching), and briefly relies on fallback text if a fetch fails.
  - **Option B — Inline translated text in HTML (e.g., all 3 languages embedded in markup or `data-*` attributes):**
    - **Advantages:** Works offline via `file://` without `fetch()` and requires no extra HTTP requests when switching languages.
    - **Disadvantages:** Violates separation of text from markup (`NFR-06`), bloats `index.html` to roughly 3x the copy size, complicates manual review of `kk`/`ru`/`en` translations, and risks leaving hidden duplicate text visible to assistive tools or search indexing.
  - **Chosen option & why:** **Option A (runtime-fetched JSON files)** because `NFR-06` explicitly requires texts to be stored separately from markup in per-language files, it keeps `index.html` small and easy to review before publishing, and local testing already uses a static HTTP server (`python3 -m http.server`).

## Reused components
- None — all markup, styles, and scripts are self-authored in vanilla HTML/CSS/JS using system fonts only (see [LICENSES.md](../LICENSES.md)).

## Requirements-to-design mapping
Traceability from [requirements.csv](requirements.csv) to design elements:

| Requirement ID | Design element |
| --- | --- |
| `FR-01`, `US-01` | Header language buttons (`data-testid="lang-kk"`, `lang-ru`, `lang-en`) + `fetch("i18n/<lang>.json")` loader |
| `FR-02`, `AC-01`, `AC-02` | i18n loader updating `[data-i18n]` DOM nodes, `<html lang>`, and `<title>` |
| `FR-03` | Warm-up `data-section="intro"` + workout-stage `<nav>` links |
| `FR-04`, `US-02`, `AC-03` | Main set `data-section="education"` displaying KBTU, major, year, and school |
| `FR-05` | Main set `data-section="subjects"` listing completed subjects (Algebra, Informatics, Physics) with 1-line descriptions |
| `FR-06`, `US-03`, `AC-04` | Accessory set `data-section="activities"` displaying training hobby and achievements |
| `FR-07` | Accessory set `data-section="projects"` listing safe public projects |
| `FR-08` | Cool-down `data-section="plans"` describing future business/IT plans |
| `FR-09`, `US-04`, `AC-05` | Cool-down `data-section="contact"` (Telegram `@nnnulllback`) + `data-section="privacy"` statement |
| `FR-10`, `US-05`, `AC-06` | Accessory set Interval Timer module (work/rest/rounds inputs + Start/Pause/Reset controls) |
| `NFR-01`, `US-06`, `AC-08` | Mobile-first `styles.css` (`375 px` layout, no overflow) + `data-testid="menu"` drawer |
| `NFR-02` | Semantic HTML5, `alt` attributes, `:focus-visible`, contrast palette, timer `aria-live="polite"` |
| `NFR-03` | Single static `index.html`, zero external frameworks, `< 1 MB` asset budget, session i18n cache |
| `NFR-04`, `AC-07` | HTTPS InfinityFree deployment, omitted private data, no secrets, validated timer inputs with translated errors |
| `NFR-05` | Persistent header language switcher + `localStorage` persistence in `try/catch` |
| `NFR-06` | Separated `src/i18n/{kk,ru,en}.json` files and vanilla HTML/CSS/JS with no unused dependencies |

