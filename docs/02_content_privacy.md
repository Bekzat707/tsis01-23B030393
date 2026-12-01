# Content, privacy and ethics

## Content inventory (kk, ru, en)
All UI and content texts will be stored in `src/i18n/kk.json`, `src/i18n/ru.json`, and `src/i18n/en.json` (`NFR-06`).

| item | kk | ru | en | source | owner | license / permission | classification |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `intro` (Warm-up: name, IT major, workout-session intro) | TODO | TODO | TODO | Owner-provided profile | Saparbek Bekzat | Owner permission | public |
| `education` (Main set: KBTU, Information Technology, enrolled 2023 / 3rd year, School No. 139 [TODO: confirm public/omit]) | TODO | TODO | TODO | Owner-provided profile | Saparbek Bekzat | Owner permission | public (`School No. 139`: TODO) |
| `subjects` (Main set: 5–8 completed subjects + 1-line descriptions) | TODO | TODO | TODO | TODO (subject names needed) | Saparbek Bekzat | Owner permission | public |
| `activities` (Accessory set: workout/training since age 7, gym 3x/week, District champion in [TODO: competition name]) | TODO | TODO | TODO | Owner-provided profile | Saparbek Bekzat | Owner permission | public |
| `projects` (Accessory set: "This portfolio website" as first project) | TODO | TODO | TODO | Owner-provided profile + repo | Saparbek Bekzat | Owner permission | public |
| `plans` (Cool-down: become a successful businessman or work in IT) | TODO | TODO | TODO | Owner-provided profile | Saparbek Bekzat | Owner permission | public |
| `contact` (Cool-down: Telegram `@nnnulllback`) | TODO | TODO | TODO | Owner-provided profile | Saparbek Bekzat | Owner permission | public |
| `privacy statement` (Cool-down: no tracking, no PII collected, no phone/address/grades published) | TODO | TODO | TODO | Project policy | Saparbek Bekzat | Owner permission | public |
| `images / icons / fonts` | — | — | — | TODO | TODO | TODO (log in `LICENSES.md` before use) | TODO (public only if licensed/permitted) |

## Public / private / omitted
| Personal detail | Value / status | Classification | Reason |
| --- | --- | --- | --- |
| Major at KBTU | Information Technology | public | Core academic focus relevant to visitors and recruiters (`FR-04`, `US-02`). |
| Study year | Enrolled in 2023 (3rd year) | public | Shows current academic stage without exposing private records (`FR-04`). |
| Previous high school | School No. 139 | TODO (public or omitted) | Include as `public` only if it supports the academic story (`AC-03` expects school if included); otherwise mark `omitted`. |
| Completed subjects | 5–8 subjects + 1-line descriptions (`TODO`) | public | Demonstrates coursework scope without revealing grades (`FR-05`). |
| Hobby | Workout / training (sports since age 7, gym 3x/week) | public | Central to the site's workout-session concept and personal profile (`FR-06`). |
| Achievements | District champion in `[TODO: competition name]` | public | Safe public athletic highlight once the competition name is provided (`FR-06`, `AC-04`). |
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
- **External assets (`images / icons / fonts`):** `TODO` — no third-party images, icons, or fonts are included yet; any added asset must have an explicit free/open license or written permission recorded in [LICENSES.md](../LICENSES.md).
- **Rule for AI-generated and translated text:** I must review every `kk`, `ru`, and `en` text myself before publishing to verify accuracy, grammar, and cultural/tone fit, and to ensure no facts are invented.

## Risk assessment: oversharing, copyright, false claims, bias, account security
| Risk | Likelihood | Impact | Mitigation |
| --- | --- | --- | --- |
| **Oversharing** (accidentally publishing phone, address, grades, documents, or IDs) | Medium | High | Keep private/omitted items strictly out of `src/` and `docs/`, use `@nnnulllback` only for contact, and audit commits before pushing. |
| **Copyright** (using unlicensed images, icons, or fonts) | Medium | Medium | Avoid unverified assets; use only self-created or properly licensed assets (`TODO`) and log every source and license in `LICENSES.md`. |
| **False claims** (exaggerated subjects, projects, or unverified achievement details) | Medium | High | Publish only verified facts from owner data, mark missing items (`subjects`, competition name) as `TODO`, and list only "This portfolio website" as a project. |
| **Bias or errors in AI-generated text** (mistranslations in `kk`/`ru`/`en` or hallucinated wording) | High | Medium | Apply the mandatory owner review rule: manually check every `kk`, `ru`, and `en` string before publishing. |
| **Account security** (compromised GitHub or InfinityFree credentials, leaked tokens, HTTP downgrade) | Low | High | Enable 2FA on GitHub, use strong unique passwords, never commit tokens/credentials to the public repo, and serve InfinityFree only over HTTPS. |

## Contact method
- **Primary public contact:** Telegram `@nnnulllback` (`https://t.me/nnnulllback`).
- **Privacy safeguard:** No phone number, home address, or backend form collecting visitor data is used; the contact section includes a short privacy statement explaining that the site collects no personal data (`FR-09`, `NFR-04`, `AC-05`).

