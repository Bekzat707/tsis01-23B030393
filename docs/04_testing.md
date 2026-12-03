# Testing, security and quality

Test case definitions and recorded results are stored in [tests.csv](tests.csv). Automated CLI checks, Node VM simulations, and headless Google Chrome tests (`375 px` and `1280 px`) ran on `2026-12-03`; manual cross-browser (`Safari`/`Firefox`), full manual keyboard/screen-reader walkthrough, live deployed post-refactor InfinityFree checks, and independent peer testing remain **TODO** for manual completion.

## Test strategy
- **Automated checks:** Static JSON syntax and key-parity validation (`kk`/`ru`/`en`), JS syntax check (`node --check`), insecure URL (`http://`) grep scan, and total `src/` size check (`< 1 MB`).
- **Browser & functional simulation:** Headless Google Chrome (`375 px` iframe and `1280 px` desktop) for DOM/layout overflow, language switching, menu toggle, and timer controls, paired with Node VM tests for offline/blocked `localStorage` error handling.
- **Manual tests:** Independent peer testing on phone/desktop, Safari/Firefox compatibility, full `Tab` + screen-reader check (`T-09`, `T-10`), and live InfinityFree verification after final `htdocs` upload (`T-12`).
- **Security checks:** Repository secret/PII audit, HTTPS-only links, and strict integer validation (`T-13`, `T-14`).

## Environments
- **Local automated & Chrome headless (`2026-12-03`):** Google Chrome headless (`375 px` and `1280 px`), Node.js `v20.19.6`, Python `3.13.5` on macOS.
- **Local HTTP server (for manual/peer check):** `python3 -m http.server 8000 --directory src` (`http://localhost:8000`).
- **Production hosting:** InfinityFree static `htdocs` at `https://23b030393.freedev.app`.

## Automated checks
| Check | Command | Purpose | Result (`2026-12-03`) |
| --- | --- | --- | --- |
| JSON validity & key parity | Python `json.load` + key diff across `kk`, `ru`, `en` | Verify valid JSON and matching keys (`T-15`) | **PASS** — 78 identical keys in `kk`/`ru`/`en`, 0 missing HTML keys |
| JavaScript syntax | `node --check src/app.js` | Catch JS syntax errors (`T-15`) | **PASS** — exit code 0 |
| Insecure URL scan | `grep -rn "http://" src/` | Confirm zero `http://` links or assets (`T-13`) | **PASS** — 0 matches in `src/` |
| Bundle weight | Python file size sum in `src/` | Confirm total site size `< 1 MB` (`NFR-03`, `T-15`) | **PASS** — `54,746` bytes (~53.5 KB) |
| Headless Chrome E2E (`375 px` & `1280 px`) | Chrome headless `srcdoc` test across `en`/`ru`/`kk` | Verify `lang`, overflow, menu, validation, timer (`T-01`–`T-08`) | **PASS** — `375/375` in all 3 languages, `1280/1280`, `menu=true`, `err=true`, `Work->00:29->Paused->Ready:00:30` |

## Manual user testing
Independent peer test plan (must be completed by at least one other person before final submission):
1. **What the tester should do:**
   - Open `https://23b030393.freedev.app` (or local `http://localhost:8000`) on a phone / `375 px` viewport and a `1280 px` desktop browser (`T-08`, `T-10`).
   - Switch between `EN`, `RU`, and `KK` (`T-01`, `T-02`) and reload to confirm language persistence.
   - Open and close the mobile menu (`data-testid="menu"`), click section links, and navigate with `Tab` / `Escape` (`T-03`, `T-04`, `T-09`).
   - Run the interval timer (`30 s` work, `10 s` rest, Start/Pause/Reset, `T-06`) and test invalid inputs (`-5`, `abc`, `0`, `T-07`).
   - Verify the Telegram contact link, privacy notice (`T-05`), and Network tab for HTTPS / zero 404s (`T-12`).
2. **What to record:**
   - Tester initials/role, browser & OS, viewport width, date, observed `actual` result, `PASS`/`FAIL`, and screenshot/log paths in `docs/evidence/`.
3. **Peer testing status:** **TODO** (not yet executed by a second person; do not fabricate results).

## Defects and corrections
| Defect ID | Test ID | Description | Severity | Fix | Status |
| --- | --- | --- | --- | --- | --- |
| D-01 | `T-07`, `T-11` | If `i18n/*.json` fetch failed leaving `currentDict` null, invalid timer input showed an empty red `role="alert"` banner (`""`). | Medium | Added `FALLBACK_TIMER_ERRORS` in `src/app.js` inside `renderTimer()`. | Fixed & verified (`T-11` PASS) |
| D-02 | `T-08`, `T-15` | Dead `.todo-box` CSS rules remained in `src/styles.css` after TODO removal, and `ul.info-list` had wide default browser left padding. | Low | Removed `.todo-box` / `--todo-*` variables and added `ul.info-list { padding-left: 1.25rem; }`. | Fixed & verified (Chrome `375/375` PASS) |

## HTTPS, input validation, secrets, authentication, failure handling, backup
- **HTTPS:** External link (`https://t.me/nnnulllback`) and InfinityFree site (`https://23b030393.freedev.app`) use HTTPS; `grep -rn "http://" src/` returned 0 matches (`T-13` **PASS**; live `T-12` post-upload check **TODO**).
- **Input validation:** Timer inputs (`work` 1–3600, `rest` 0–3600, `rounds` 1–99) use strict `/^\d+$/` validation, translated errors, and `textContent` output (`T-07`, `T-14` **PASS**).
- **Secret handling:** Zero passwords, tokens, phone numbers, home addresses, grades, or documents in `src/` or tracked repository files (`T-13` **PASS**).
- **Authentication:** Not used (`has_auth: false`); static site has no login or user accounts.
- **Failure handling:** `localStorage` access is wrapped in `try/catch`; missing/failed `i18n/*.json` fetches fall back to `en` or static HTML + `FALLBACK_TIMER_ERRORS` (`T-11` **PASS**).
- **Backup of source files:** Source code and docs are tracked in GitHub (`https://github.com/Bekzat707/tsis01-23B030393`) and tagged `v1.0` (`PASS` after final commit/tag).

## Requirements traceability (AC -> test IDs)
| Acceptance Criterion | Requirement summary | Test ID(s) | Result |
| --- | --- | --- | --- |
| `AC-01` | Select `RU` -> Russian text + `<html lang="ru">` | `T-01` | **PASS** (Chrome + Node VM) |
| `AC-02` | Select `KK` or `EN` -> opens in chosen language | `T-02` | **PASS** (Chrome + Node VM) |
| `AC-03` | Education section shows KBTU, major, school | `T-03` | **PASS** (Chrome + `deploy_final_en.png`) |
| `AC-04` | Activities section shows hobby/achievements in chosen language | `T-04` | **PASS** (Chrome `en`/`ru`/`kk`) |
| `AC-05` | Contact section has safe contact and no phone/address | `T-05` | **PASS** (Chrome + HTML check) |
| `AC-06` | Timer `30 s` work / `10 s` rest runs Start and Pause | `T-06` | **PASS** (Chrome + Node VM) |
| `AC-07` | Invalid timer input displays translated error message | `T-07` | **PASS** (Chrome + Node VM) |
| `AC-08` | `375 px` viewport has no horizontal scrolling | `T-08` | **PASS** (Chrome `375/375` in `en`/`ru`/`kk`) |
