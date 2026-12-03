# Content, privacy and ethics

## Content inventory (kk, ru, en)
All UI and content texts will be stored in `src/i18n/kk.json`, `src/i18n/ru.json`, and `src/i18n/en.json` (`NFR-06`).

| item | kk | ru | en | source | owner | license / permission | classification |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `intro` (Warm-up: name, IT major, workout-session intro) | `i18n/kk.json` (`intro.*`) | `i18n/ru.json` (`intro.*`) | `i18n/en.json` (`intro.*`) | Owner-provided profile | Saparbek Bekzat | Owner permission | public |
| `education` (Main set: KBTU, Information Technology, enrolled 2023 / 3rd year, School No. 139) | `i18n/kk.json` (`education.*`) | `i18n/ru.json` (`education.*`) | `i18n/en.json` (`education.*`) | Owner-provided profile | Saparbek Bekzat | Owner permission | public |
| `subjects` (Main set: Algebra, Informatics, Physics + 1-line descriptions) | `i18n/kk.json` (`subjects.*`) | `i18n/ru.json` (`subjects.*`) | `i18n/en.json` (`subjects.*`) | Owner-provided profile | Saparbek Bekzat | Owner permission | public |
| `activities` (Accessory set: workout/training since age 7, gym 3x/week, District champion at Shymkent city competition "Spartak") | `i18n/kk.json` (`activities.*`, `timer.*`) | `i18n/ru.json` (`activities.*`, `timer.*`) | `i18n/en.json` (`activities.*`, `timer.*`) | Owner-provided profile | Saparbek Bekzat | Owner permission | public |
| `projects` (Accessory set: "This portfolio website" as first project) | `i18n/kk.json` (`projects.*`) | `i18n/ru.json` (`projects.*`) | `i18n/en.json` (`projects.*`) | Owner-provided profile + repo | Saparbek Bekzat | Owner permission | public |
| `plans` (Cool-down: become a successful businessman or work in IT) | `i18n/kk.json` (`plans.*`) | `i18n/ru.json` (`plans.*`) | `i18n/en.json` (`plans.*`) | Owner-provided profile | Saparbek Bekzat | Owner permission | public |
| `contact` (Cool-down: Telegram `@nnnulllback`) | `i18n/kk.json` (`contact.*`) | `i18n/ru.json` (`contact.*`) | `i18n/en.json` (`contact.*`) | Owner-provided profile | Saparbek Bekzat | Owner permission | public |
| `privacy statement` (Cool-down: no tracking, no PII collected, no phone/address/grades published) | `i18n/kk.json` (`privacy.*`) | `i18n/ru.json` (`privacy.*`) | `i18n/en.json` (`privacy.*`) | Project policy | Saparbek Bekzat | Owner permission | public |
| `images / icons / fonts` | — | — | — | None used (system fonts only) | — | N/A (`TODO` if any external media is added later) | omitted (none used) |

## Public / private / omitted
| Personal detail | Value / status | Classification | Reason |
| --- | --- | --- | --- |
| Major at KBTU | Information Technology | public | Core academic focus relevant to visitors and recruiters (`FR-04`, `US-02`). |
| Study year | Enrolled in 2023 (3rd year) | public | Shows current academic stage without exposing private records (`FR-04`). |
| Previous high school | School No. 139 | public | Included as public academic background supporting the owner's profile (`FR-04`, `AC-03`). |
| Completed subjects | Algebra, Informatics, Physics + 1-line descriptions | public | Demonstrates coursework scope without revealing grades (`FR-05`). |
| Hobby | Workout / training (sports since age 7, gym 3x/week) | public | Central to the site's workout-session concept and personal profile (`FR-06`). |
| Achievements | District champion at the Shymkent city competition "Spartak" | public | Safe public athletic highlight (`FR-06`, `AC-04`). |
| Projects | "This portfolio website" (first project) | public | Safe public work sample (`FR-07`). |
| Future plans | Become a successful businessman or work in IT | public | Shares study and career direction (`FR-08`). |
| Contact method | Telegram `@nnnulllback` | public | Enables contact without publishing phone number or address (`FR-09`, `AC-05`). |
| Phone number | — | omitted | Private contact detail excluded to prevent spam and privacy exposure (`NFR-04`, `AC-05`). |
| Home address | — | omitted | Sensitive physical location excluded for personal safety (`NFR-04`, `AC-05`). |
| Grades | — | omitted | Private academic performance data excluded from the public site (`NFR-04`). |
| Documents | — | omitted | Identity and academic documents excluded to prevent misuse or identity theft (`NFR-04`). |
| ID numbers | — | omitted | Government and personal ID numbers excluded from public pages (`NFR-04`). |
| Hosting / repo credentials | GitHub & InfinityFree logins/tokens | private | Strictly kept off the repository and used only by the owner (`NFR-04`). |

## Permissions
- **Owner-authored content:** Text and code created by Saparbek Bekzat are published with owner permission.
- **External assets (`images / icons / fonts`):** None used (system fonts only); if any external asset is added later, its license/permission must be recorded in [LICENSES.md](../LICENSES.md) (`TODO` only if media is added).
- **Rule for AI-generated and translated text:** I must review every `kk`, `ru`, and `en` text myself before publishing to verify accuracy, grammar, and cultural/tone fit, and to ensure no facts are invented.

## Risk assessment: oversharing, copyright, false claims, bias, account security
| Risk | Likelihood | Impact | Mitigation |
| --- | --- | --- | --- |
| **Oversharing** (accidentally publishing phone, address, grades, documents, or IDs) | Medium | High | Keep private/omitted items strictly out of `src/` and `docs/`, use `@nnnulllback` only for contact, and audit commits before pushing. |
| **Copyright** (using unlicensed images, icons, or fonts) | Low | Medium | Avoid unverified assets (currently system fonts only); log source and license in `LICENSES.md` before adding any media (`TODO` if media is added). |
| **False claims** (exaggerated subjects, projects, or unverified achievement details) | Medium | High | Publish only owner-verified facts (Algebra, Informatics, Physics, "Spartak" achievement, and "This portfolio website"). |
| **Bias or errors in AI-generated text** (mistranslations in `kk`/`ru`/`en` or hallucinated wording) | High | Medium | Apply the mandatory owner review rule: manually check every `kk`, `ru`, and `en` string before publishing. |
| **Account security** (compromised GitHub or InfinityFree credentials, leaked tokens, HTTP downgrade) | Low | High | Enable 2FA on GitHub, use strong unique passwords, never commit tokens/credentials to the public repo, and serve InfinityFree only over HTTPS. |

## Contact method
- **Primary public contact:** Telegram `@nnnulllback` (`https://t.me/nnnulllback`).
- **Privacy safeguard:** No phone number, home address, or backend form collecting visitor data is used; the contact section includes a short privacy statement explaining that the site collects no personal data (`FR-09`, `NFR-04`, `AC-05`).

