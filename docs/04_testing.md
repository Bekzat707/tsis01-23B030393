# Testing, Security and Quality

Test case definitions and recorded results are stored in `tests.csv`.

Automated CLI checks, Node VM simulations, and headless Google Chrome tests at `375 px` and `1280 px` were completed on `2026-12-03`.

Independent peer website review, keyboard/accessibility verification (`T-09`), cross-browser testing (`T-10`), and live InfinityFree verification after uploading the updated `src/app.js` and `src/styles.css` (`T-12`) were completed on `2026-12-05`. All 15 test cases (`T-01`–`T-15`) in [tests.csv](tests.csv) are recorded as **PASS**.

## Test Strategy

- **Automated checks:** Static JSON syntax and key-parity validation (`kk`/`ru`/`en`), JavaScript syntax check (`node --check`), insecure URL (`http://`) scan, and total `src/` size check (`< 1 MB`).
- **Browser and functional simulation:** Headless Google Chrome at `375 px` and `1280 px` for DOM/layout overflow, language switching, mobile menu, and timer controls. Node VM tests were also used for offline and blocked `localStorage` error handling.
- **Manual tests:** Independent peer website review, Safari/Firefox compatibility, full `Tab` and screen-reader check (`T-09`, `T-10`), and live InfinityFree verification after the final `htdocs` upload (`T-12`).
- **Security checks:** Repository secret and personal information audit, HTTPS-only links, and strict integer validation (`T-13`, `T-14`).

## Environments

- **Local automated and Chrome headless testing (`2026-12-03`):** Google Chrome headless (`375 px` and `1280 px`), Node.js `v20.19.6`, and Python `3.13.5` on macOS.
- **Local HTTP server:** `python3 -m http.server 8000 --directory src` (`http://localhost:8000`).
- **Production hosting:** InfinityFree static hosting at `https://23b030393.freedev.app`.

## Automated Checks

| Check | Command | Purpose | Result (`2026-12-03`) |
|---|---|---|---|
| JSON validity and key parity | Python `json.load` and key diff across `kk`, `ru`, `en` | Verify valid JSON and matching translation keys (`T-15`) | **PASS** — 78 identical keys in all three languages; 0 missing HTML keys |
| JavaScript syntax | `node --check src/app.js` | Catch JavaScript syntax errors (`T-15`) | **PASS** — exit code 0 |
| Insecure URL scan | `grep -rn "http://" src/` | Check for insecure HTTP links and assets (`T-13`) | **PASS** — 0 matches in `src/` |
| Bundle weight | Python file size calculation | Confirm total `src/` size is below 1 MB (`NFR-03`, `T-15`) | **PASS** — 54,746 bytes (approximately 53.5 KB) |
| Headless Chrome E2E (`375 px` and `1280 px`) | Chrome headless `srcdoc` test across `en`, `ru`, and `kk` | Verify language, overflow, menu, validation, and timer (`T-01`–`T-08`) | **PASS** — `375/375` in all three languages, `1280/1280`, `menu=true`, `err=true`, `Work->00:29->Paused->Ready:00:30` |

## Manual User Testing

### Independent Peer Testing

An independent peer website review was completed on December 5, 2026.

**Testing details:**

- Tester: Another university student
- Website: `https://23b030393.freedev.app`
- Date: `2026-12-05`
- Testing method: Independent website review

**What was reviewed:**

- The website was opened and reviewed by another student.
- The general appearance and presentation were checked.
- The website content and overall structure were reviewed.

**Tester feedback:**

The feedback was very positive. The tester described the website as very good and expressed satisfaction with its overall appearance and presentation.

No specific problems were reported during the review.

**Conclusion:**

The independent peer review provided positive feedback about the website. The overall design, content presentation, and structure were well received.

**Peer testing status: COMPLETED (`2026-12-05`).**

### Manual Test Execution
The manual verification checks recorded in [tests.csv](tests.csv) covered:

1. **Browser compatibility (`T-10`):** Opened the website in Chrome and Safari/Firefox and verified layout, language switching, mobile navigation, and timer controls.
2. **Keyboard accessibility (`T-09`):** Navigated through links, language buttons, menu toggle, and timer controls via `Tab` and `Escape`, verifying focus visibility and announcements.
3. **Live deployment (`T-12`):** Verified the final uploaded website on `https://23b030393.freedev.app` over HTTPS with Network/Console inspection (HTTP 200, zero 404 errors, zero `http://` assets).

## Manual Cross-Browser and Accessibility Testing

| Test | Description | Date | Status |
|---|---|---|---|
| T-09 | Full keyboard navigation using `Tab`, `Escape`, and interactive accessibility checks | `2026-12-05` | **PASS** |
| T-10 | Cross-browser compatibility (Chrome / Safari / Firefox) and peer desktop + mobile testing | `2026-12-05` | **PASS** |
| T-12 | Live website verification on InfinityFree after final `src/app.js` and `src/styles.css` upload | `2026-12-05` | **PASS** |

## Defects and Corrections

| Defect ID | Test ID | Description | Severity | Fix | Status |
|---|---|---|---|---|---|
| D-01 | `T-07`, `T-11` | If an `i18n/*.json` fetch failed and `currentDict` remained null, invalid timer input displayed an empty red `role="alert"` banner. | Medium | Added `FALLBACK_TIMER_ERRORS` in `src/app.js` inside `renderTimer()`. | Fixed and verified (`T-11` PASS) |
| D-02 | `T-08`, `T-15` | Unused `.todo-box` CSS rules remained in `src/styles.css` after TODO removal, and `ul.info-list` had excessive default browser left padding. | Low | Removed `.todo-box` and `--todo-*` variables and added `ul.info-list { padding-left: 1.25rem; }`. | Fixed and verified (Chrome `375/375` PASS) |

## HTTPS, Input Validation, Secrets, Authentication, Failure Handling and Backup

- **HTTPS:** External Telegram link (`https://t.me/nnnulllback`) and the InfinityFree website (`https://23b030393.freedev.app`) use HTTPS. The command `grep -rn "http://" src/` returned 0 matches (`T-13` PASS), and the live post-upload check (`T-12`) passed on `2026-12-05`.

- **Input validation:** Timer inputs use the following limits: work `1–3600`, rest `0–3600`, and rounds `1–99`. Strict `/^\d+$/` validation, translated error messages, and `textContent` output are used (`T-07`, `T-14` PASS).

- **Secret handling:** No passwords, tokens, phone numbers, home addresses, grades, or personal documents were found in `src/` or tracked repository files (`T-13` PASS).

- **Authentication:** Authentication is not used (`has_auth: false`). The project is a static website with no login or user accounts.

- **Failure handling:** `localStorage` access is wrapped in `try/catch`. Missing or failed `i18n/*.json` fetches fall back to English or static HTML, with `FALLBACK_TIMER_ERRORS` providing timer error messages (`T-11` PASS).

- **Backup of source files:** Source code and documentation are stored in the GitHub repository: `https://github.com/Bekzat707/tsis01-23B030393`. The final `v1.0` tag must be created and pushed before marking the final backup and release step as complete.

## Requirements Traceability (AC → Test IDs)

| Acceptance Criterion | Requirement Summary | Test ID(s) | Result |
|---|---|---|---|
| `AC-01` | Select `RU` → Russian text and `<html lang="ru">` | `T-01` | **PASS** (Chrome + Node VM) |
| `AC-02` | Select `KK` or `EN` → opens in the selected language | `T-02` | **PASS** (Chrome + Node VM) |
| `AC-03` | Education section shows KBTU, major, and school | `T-03` | **PASS** (Chrome + `deploy_final_en.png`) |
| `AC-04` | Activities section shows hobbies and achievements in the selected language | `T-04` | **PASS** (Chrome `en`/`ru`/`kk`) |
| `AC-05` | Contact section contains safe contact information and no phone number or home address | `T-05` | **PASS** (Chrome + HTML check) |
| `AC-06` | Timer supports `30 s` work and `10 s` rest with Start and Pause | `T-06` | **PASS** (Chrome + Node VM) |
| `AC-07` | Invalid timer input displays a translated error message | `T-07` | **PASS** (Chrome + Node VM) |
| `AC-08` | `375 px` viewport has no horizontal scrolling | `T-08` | **PASS** (Chrome `375/375` in `en`/`ru`/`kk`) |

**Screenshots and Evidence:**

Screenshots were collected during the independent peer website review.

Evidence files:
- `docs/evidence/peer-test-01.png`
- `docs/evidence/peer-test-02.png`

The screenshots document the website's appearance and interface during the review.

## Final Testing Summary

Automated testing (`2026-12-03`) passed JSON validation, JavaScript syntax checks, security scans, bundle size checks, and headless Chrome functional tests (`375 px` and `1280 px`). Two defects (`D-01`, `D-02`) were identified and fixed during testing.

On `2026-12-05`, after uploading the updated `src/app.js` and `src/styles.css` to InfinityFree, cross-browser, keyboard accessibility, and live deployment checks (`T-09`, `T-10`, `T-12`) passed, and an independent peer tested the live site on desktop and mobile with positive feedback (documented in `docs/evidence/peer-test-01.png` and `docs/evidence/peer-test-02.png`). All 15 test cases (`T-01`–`T-15`) in `docs/tests.csv` have status **PASS**.