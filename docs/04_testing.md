# Testing, security and quality

All test case definitions are stored in [tests.csv](tests.csv). Execution results are currently **TODO** and will be recorded after full verification and deployment.

## Test strategy
- **Automated checks:** Static syntax, i18n JSON key parity, insecure URL (`http://`) scanning, and bundle weight checks run locally via CLI before every commit.
- **Manual tests:** Functional, responsive (`375 px` and `1280 px`), accessibility, cross-browser, error-handling, and deployed InfinityFree checks executed locally and on the live HTTPS site, including independent testing by at least one peer.
- **Security checks:** Repository secret/PII audits, HTTPS enforcement, and client-side timer input sanitization/validation (`T-13`, `T-14`).

## Environments
- **Local development:** `python3 -m http.server 8000 --directory src` (`http://localhost:8000`) tested in Chrome and Safari/Firefox at `375 px` mobile and `1280 px` desktop viewports.
- **Production hosting:** InfinityFree static `htdocs` over `https://` (`TODO`: insert live URL after deployment).

## Automated checks
| Check | Command | Purpose | Status |
| --- | --- | --- | --- |
| JSON validity & key parity | `python3 -m json.tool src/i18n/{kk,ru,en}.json` + key diff | Verify valid JSON and matching keys (`T-15`) | TODO |
| JavaScript syntax | `node --check src/app.js` | Catch syntax errors before browser testing (`T-15`) | TODO |
| Insecure URL scan | `grep -rn "http://" src/` | Confirm zero `http://` links or assets (`T-13`) | TODO |
| Bundle weight | `du -sh src/` | Confirm total site size `< 1 MB` (`NFR-03`, `T-15`) | TODO |

## Manual user testing
Independent peer test plan (to be completed by at least one other person):
1. **What the tester should do:**
   - Open the site on a phone or `375 px` browser viewport and on a desktop screen (`1280 px`), checking for zero horizontal scroll (`T-08`).
   - Switch between `EN`, `RU`, and `KK` (`T-01`, `T-02`) and reload to confirm language persistence.
   - Open and close the mobile menu (`data-testid="menu"`), click section links, and navigate with `Tab` / `Escape` (`T-03`, `T-04`, `T-09`).
   - Run the interval timer (`30 s` work, `10 s` rest, Start/Pause/Reset, `T-06`) and test invalid inputs (`-5`, `abc`, `0`, `T-07`).
   - Verify the Telegram contact link and privacy notice (`T-05`).
2. **What to record:**
   - Tester identifier (initials/role), browser & OS, viewport width, test date, observed `actual` behavior, `PASS`/`FAIL` `result`, and screenshot/log references in `docs/evidence/`.
3. **Peer testing status:** `TODO`

## Defects and corrections
| Defect ID | Test ID | Description | Severity | Fix | Status |
| --- | --- | --- | --- | --- | --- |
| — | — | TODO: log defects found during test execution | — | — | TODO |

## HTTPS, input validation, secrets, authentication, failure handling, backup
- **HTTPS:** InfinityFree site and external links (`https://t.me/nnnulllback`) use HTTPS only; zero `http://` assets (`T-12`, `T-13`) — **Result: TODO**.
- **Input validation:** Timer inputs (`work` 1–3600, `rest` 0–3600, `rounds` 1–99) use strict `/^\d+$/` validation, translated error messages, and safe `textContent` rendering with no HTML injection (`T-07`, `T-14`) — **Result: TODO**.
- **Secret handling:** No passwords, API keys, tokens, phone numbers, home addresses, grades, or documents exist in the public repo (`T-13`) — **Result: TODO**.
- **Authentication:** Not used (`has_auth: false`); static site has no login or user accounts.
- **Failure handling:** `localStorage` access is wrapped in `try/catch`; missing or failed `i18n/*.json` fetches fall back to `en` or static HTML fallback copy (`T-11`) — **Result: TODO**.
- **Backup of source files:** Source code and docs are versioned in GitHub (`https://github.com/Bekzat707/tsis01-23B030393`) with tagged releases (`v1.0`) prior to uploading `src/` to InfinityFree `htdocs` — **Result: TODO**.

## Requirements traceability (AC -> test IDs)
| Acceptance Criterion | Requirement summary | Test ID(s) | Result |
| --- | --- | --- | --- |
| `AC-01` | Select `RU` -> Russian text + `<html lang="ru">` | `T-01` | TODO |
| `AC-02` | Select `KK` or `EN` -> opens in chosen language | `T-02` | TODO |
| `AC-03` | Education section shows KBTU, major, school | `T-03` | TODO |
| `AC-04` | Activities section shows hobby/achievements in chosen language | `T-04` | TODO |
| `AC-05` | Contact section has safe contact and no phone/address | `T-05` | TODO |
| `AC-06` | Timer `30 s` work / `10 s` rest runs Start and Pause | `T-06` | TODO |
| `AC-07` | Invalid timer input displays translated error message | `T-07` | TODO |
| `AC-08` | `375 px` viewport has no horizontal scrolling | `T-08` | TODO |

