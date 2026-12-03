# AI workflow and agentic review

## Context given to the agent
The review agent was given:
- [AGENTS.md](../AGENTS.md) and [README.md](../README.md) (scope, conventions, required `data-testid` / `data-section` hooks, privacy rules)
- [docs/requirements.csv](requirements.csv) and [docs/01_requirements.md](01_requirements.md) (`FR-01`–`FR-10`, `NFR-01`–`NFR-06`, `US-01`–`US-06`, `AC-01`–`AC-08`)
- [docs/02_content_privacy.md](02_content_privacy.md) and [docs/03_design.md](03_design.md)
- All source files in `src/` (`index.html`, `styles.css`, `app.js`, `i18n/kk.json`, `i18n/ru.json`, `i18n/en.json`)

## Review findings

| ID | Suggestion | Decision | Reason | Evidence (commit, file, test) |
| --- | --- | --- | --- | --- |
| R-01 | Remove unused `.todo-box` CSS rules and `--todo-*` variables left after replacing content placeholders (`NFR-06`). | accepted | Dead CSS increases bundle weight and contradicts `NFR-06` ("no unused code/dependencies"). | `src/styles.css` (removed `.todo-box`, `--todo-*`); verified via Chrome layout check (`vw=375, sw=375`). |
| R-02 | Add English fallback messages (`FALLBACK_TIMER_ERRORS`) in `src/app.js` when `currentDict` is `null` if `i18n/*.json` fetch fails (`T-11`). | accepted | Prevents an empty red `role="alert"` box when opened offline or over `file://` without `i18n` JSON. | `src/app.js` (`FALLBACK_TIMER_ERRORS`); verified by `T-11` Node VM simulation (`offlineApp` test passed). |
| R-03 | Align `ul.info-list` left padding (`1.25rem`) in `src/styles.css` and synchronize `sitemap.mmd` and `03_design.md` with actual timer placement inside `activities`. | accepted | Browser default `40px` `ul` padding misaligned subjects vs education list, and design docs still listed `5–8` subjects and separate timer placement. | `src/styles.css`, `docs/diagrams/sitemap.mmd`, `docs/03_design.md`. |
| R-04 | Add `html, body { overflow-x: hidden; }` to guarantee no horizontal scroll at `375 px` (`NFR-01`). | corrected | `overflow-x: hidden` hides layout bugs and breaks `position: sticky` on `.site-header`. Replaced with `min-width: 0` on `.card` / `input` and `minmax(0, 1fr)` grid tracks. | `src/styles.css` (`.card`, `.field input`, `.stage-grid`); verified in headless Chrome (`vw=375, sw=375` across `en`/`ru`/`kk`). |
| R-05 | Load Google Fonts (`Inter`) and an external icon CDN (`Lucide`/`Heroicons`) to enhance styling. | rejected | Violates strict constraints (`no external CDN`, `use system fonts`, `< 1 MB` fast load `NFR-03`, zero external dependencies `NFR-06`). | `src/index.html`, `src/styles.css` (`system-ui` font stack kept), `LICENSES.md`. |
