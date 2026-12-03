# Requirements baseline

Source of truth for all requirement IDs, priorities, and iterations: [requirements.csv](requirements.csv).

## Target audience
- **Recruiters & internship reviewers:** quickly verify KBTU education, completed subjects, and safe public projects (`US-02`).
- **Peers, instructors & general visitors:** browse the owner's background, training hobby/achievements, future plans, and use the workout interval timer in Kazakh (`kk`), Russian (`ru`), or English (`en`) (`US-01`, `US-03`, `US-05`).
- **Mobile visitors:** read and interact comfortably on `375 px` screens (`US-06`).

## User goals
- `US-01` (`FR-01`, `AC-01`, `AC-02`): Read every main page/section in the visitor's preferred language (`kk`, `ru`, `en`) with `<html lang>` updated accordingly.
- `US-02` (`FR-04`, `AC-03`): Quickly find KBTU, major, and previous high school details in the education section.
- `US-03` (`FR-06`, `AC-04`): Learn about the owner's training hobby, achievements, and extracurricular activities.
- `US-04` (`FR-09`, `AC-05`): Contact the owner safely without exposing personal phone numbers or home addresses.
- `US-05` (`FR-10`, `AC-06`, `AC-07`): Configure work/rest/rounds on the workout interval timer, control playback, and see translated validation errors on invalid input.
- `US-06` (`NFR-01`, `AC-08`): Navigate comfortably on a `375 px` mobile viewport without horizontal scrolling.

## Scope
Static personal website for KBTU student `23B030393` structured as a single workout session, built with HTML, CSS, and vanilla JavaScript (`NFR-06`), supporting `kk`, `ru`, and `en` (`FR-01`, `FR-02`):
- **Warm-up:** Introduction and session-style navigation (`FR-03`).
- **Main set:** Education (KBTU, major, high school) and completed subjects (`FR-04`, `FR-05`).
- **Accessory set:** Training hobby/achievements/activities, safe project links, and an interactive interval timer with work/rest/rounds, start/pause/reset, input validation, and `aria-live` updates (`FR-06`, `FR-07`, `FR-10`, `NFR-02`, `NFR-04`).
- **Cool-down:** Future study/career plans, safe contact method, and short privacy statement (`FR-08`, `FR-09`).
- **Cross-cutting:** Responsive `375 px` layout (`NFR-01`), accessibility (`NFR-02`), fast load `< 3 s` and `< 1 MB` weight (`NFR-03`), HTTPS & privacy (`NFR-04`), one-click remembered language selection (`NFR-05`), and separated `i18n` JSON files (`NFR-06`).

## Constraints
- **HTTPS only:** All hosting URLs, external links, and assets must use HTTPS (`NFR-04`).
- **Free InfinityFree hosting:** Deployed strictly as static files uploaded to `htdocs` (no server-side runtime).
- **No private data:** Exclude phone numbers, home addresses, grades/transcripts, identity documents, and repository secrets (`NFR-04`, `AC-05`).
- **Free AI tokens only:** All AI-assisted planning, coding, and review must stay within free-tier token quotas.
- **5-day deadline (6 Dec 2026):** Scope and iterations must fit delivery by 6 Dec 2026.
- **Tech stack:** Pure static HTML, CSS, and vanilla JS; no frameworks or unused dependencies (`NFR-06`).

## Risks
| Risk | Impact | Mitigation |
| --- | --- | --- |
| Incomplete or inconsistent `kk`/`ru`/`en` translations | Missing UI text or broken language switch (`FR-01`, `FR-02`) | Store all copy in `src/i18n/{kk,ru,en}.json`, validate JSON syntax, and verify all keys match across all three locales. |
| Free InfinityFree hosting downtime or slow response | Site unavailable or exceeds `< 3 s` load target (`NFR-03`) | Keep total bundle `< 1 MB` with zero external frameworks, test locally first, and verify HTTPS delivery after upload. |
| Accidental oversharing of private data or secrets | Exposure of phone, address, grades, or tokens in public repo (`NFR-04`, `AC-05`) | Enforce privacy exclusions during content review and scan the repo before every commit. |
| Interval timer accessibility or invalid-input bugs | Screen readers miss state updates or bad inputs break countdown (`FR-10`, `NFR-02`, `AC-07`) | Announce timer state via `aria-live`, support keyboard controls, and validate work/rest/rounds with translated error messages. |
| Running out of free AI tokens before deadline | Delays in implementation or review before 6 Dec 2026 | Prioritize Iteration 1 core pages first, keep prompts concise, and rely on manual checks for straightforward fixes. |
| Mobile layout overflow at `375 px` | Horizontal scrolling degrades mobile UX (`NFR-01`, `AC-08`) | Design mobile-first CSS, test at `375 px` width in browser DevTools, and fix any overflowing elements early. |

## Exclusions
- Private personal data: phone numbers, home addresses, academic grades/transcripts, and personal documents (`NFR-04`, `AC-05`).
- Backend servers, databases, contact-form mail servers, or user accounts/authentication.
- Third-party JS/CSS frameworks, heavy media assets (`>= 1 MB`), and unused dependencies (`NFR-03`, `NFR-06`).
- Any `http://` assets, external links, or repository secrets (`NFR-04`).

## Backlog and iterations
Prioritized directly from the `priority` and `iteration` columns in [requirements.csv](requirements.csv):

### Iteration 1 (Core static site, content, i18n, and privacy baseline)
| ID | Type | Parent | Requirement summary | Priority | Iteration |
| --- | --- | --- | --- | --- | --- |
| FR-01 | FR | — | Switch language between `kk` / `ru` / `en` on every main page | high | 1 |
| FR-02 | FR | — | Update all visible text and `<html lang>` on language switch | high | 1 |
| FR-03 | FR | — | Home page short intro and session-style navigation | high | 1 |
| FR-04 | FR | — | Education section shows KBTU, major, previous high school | high | 1 |
| FR-09 | FR | — | Contact section with safe contact method and privacy statement | high | 1 |
| NFR-01 | NFR | — | Layout works at `375 px` width without horizontal scroll | high | 1 |
| NFR-04 | NFR | — | HTTPS only, no private data/secrets, timer inputs validated | high | 1 |
| US-01 | US | FR-01 | Visitor reads the site in their chosen language | high | 1 |
| US-02 | US | FR-04 | Recruiter sees education quickly | high | 1 |
| US-04 | US | FR-09 | Visitor contacts owner without exposing personal data | high | 1 |
| AC-01 | AC | US-01 | Selecting `RU` shows Russian text and `<html lang="ru">` | high | 1 |
| AC-02 | AC | US-01 | Selecting `KK` or `EN` opens same page in that language | high | 1 |
| AC-03 | AC | US-02 | Education section shows KBTU, major, and school | high | 1 |
| AC-05 | AC | US-04 | Contact section has contact method and no phone/address | high | 1 |
| FR-05 | FR | — | Subjects section lists completed subjects with short descriptions | medium | 1 |
| FR-06 | FR | — | Activities section shows training hobby, achievements, activities | medium | 1 |
| FR-07 | FR | — | Projects section shows projects with safe links only | medium | 1 |
| US-03 | US | FR-06 | Visitor learns about owner's hobby and achievements | medium | 1 |
| AC-04 | AC | US-03 | Activities section shows hobby/achievements in chosen language | medium | 1 |
| FR-08 | FR | — | Plans section describes future study and career plans | low | 1 |

### Iteration 2 (Interval timer, accessibility, performance, and polish)
| ID | Type | Parent | Requirement summary | Priority | Iteration |
| --- | --- | --- | --- | --- | --- |
| NFR-02 | NFR | — | `alt` text, keyboard nav, contrast, timer `aria-live` | high | 2 |
| US-06 | US | NFR-01 | Mobile user has comfortable phone experience | high | 2 |
| AC-08 | AC | US-06 | Any page at `375 px` width has no horizontal scrolling | high | 2 |
| FR-10 | FR | — | Interval timer: set work/rest/rounds and start/pause/reset | medium | 2 |
| NFR-03 | NFR | — | Page loads `< 3 s`, total weight `< 1 MB` | medium | 2 |
| NFR-05 | NFR | — | One-click language switch and remembered choice | medium | 2 |
| NFR-06 | NFR | — | Separate per-language text files, no unused dependencies | medium | 2 |
| US-05 | US | FR-10 | Visitor uses workout timer on the site | medium | 2 |
| AC-06 | AC | US-05 | Setting `30 s` work / `10 s` rest runs countdown; Pause stops it | medium | 2 |
| AC-07 | AC | US-05 | Invalid timer input displays translated error message | medium | 2 |

## Changes after teacher checkpoints
No teacher supervision checkpoint feedback has been recorded yet (see [08_checkpoints.md](08_checkpoints.md)). After each checkpoint, record any scope/requirement adjustments here.

