---
id: 1
date: 2026-12-01
tool: Antigravity
model: ⚠️ Gemini 4
stage: planning
---
## Prompt summary
Asked the agent to read the repository structure and fill only README.md and AGENTS.md
(student info, scope, run commands, repository map, conventions, acceptance criteria)
for a static three-language (kk/ru/en) personal website with a workout-session concept,
hosted on InfinityFree.

## Exact prompt
⚠️ Ran list repository structure
Analyzed README.md:L1-15
Analyzed AGENTS.md:L1-13
Analyzed LICENSES.md:L1-4
Analyzed submission.json:L1-17
Analyzed requirements.csv:L1
Analyzed tests.csv:L1
Analyzed README.md:L1
Analyzed 02_Source.txt:L1-2
Analyzed 04_Demo.txt:L1-4
Ran list src and docs subdirectories
Analyzed 01_requirements.md:L1-16
Analyzed 02_content_privacy.md:L1-12
Analyzed 03_design.md:L1-18
Analyzed 04_testing.md:L1-10
Analyzed 05_ai_review.md:L1-9
Analyzed 06_deployment.md:L1-16
Analyzed 07_reflection.md:L1-10
Analyzed 08_checkpoints.md:L1-12

```
Read the whole repository structure first (README.md, AGENTS.md, LICENSES.md, submission.json, docs/, ai/, submission/).

Project: TSIS #01, a static personal website for a KBTU student.
Student ID: 23B030393. Repository: https://github.com/Bekzat707/tsis01-23B030393
Concept: the site is structured like one workout session (Warm-up = intro, Main set = education/subjects,
Accessory set = activities/projects + an interval timer, Cool-down = plans/contact/privacy).
Stack: HTML, CSS, vanilla JavaScript. No backend, no frameworks. Languages: Kazakh (kk), Russian (ru), English (en).
Hosting: InfinityFree (static files uploaded to htdocs, HTTPS only).

Task: fill ONLY README.md and AGENTS.md. Do not touch any other file.

README.md (keep the existing headings: Student, Links, Scope, How to run, Repository map):
- Student: ID 23B030393, name Saparbek Bekzat, group Thursday 14-17
- Links: repository URL; site URL and vibe platform = TODO (filled after deployment)
- Scope: what the site includes and what is excluded (no private data, no phone/address/grades, no backend)
- How to run: serve the src/ folder locally with a simple static server (e.g. python3 -m http.server) and the URL to open
- Repository map: short description of every top-level folder and file

AGENTS.md (keep headings: Scope, Commands, Conventions, Acceptance criteria):
- Commands: how to run and check the site locally
- Conventions: semantic HTML; texts stored separately from markup in i18n/kk.json, ru.json, en.json;
  required data-testid="lang-kk|lang-ru|lang-en" language buttons (data-testid="menu" for a mobile menu toggle);
  <html lang> must update on language switch; data-section values: intro, education, subjects, activities,
  projects, plans, contact, privacy; <meta charset="utf-8">, viewport meta, meaningful <title>;
  alt text on every image; no horizontal scroll at 375 px; no http:// assets; no secrets or private data in the repo;
  commit messages follow "type: short description"
- Acceptance criteria: a short checklist based on docs/requirements.csv (the requirement IDs FR/NFR/US/AC are the source of truth)

Rules: do not invent personal facts, leave TODO markers where my data is missing; keep the existing
two final lines about public repository / HTTPS; write in English; keep it short and clear.
```

## Complete response
```
Analyzed exchange-01.md:L1-21
Analyzed exchange-02.md:L1-21
Analyzed exchange-03.md:L1-21
Analyzed exchange-04.md:L1-21
Analyzed exchange-05.md:L1-21
Analyzed exchange-06.md:L1-21
Edited README.md
Edited AGENTS.md
Ran check modified files in git

Updated README.md and AGENTS.md without modifying any other files (`git status --short` shows only `M AGENTS.md` and `M README.md`).

### Summary of changes
- README.md:
  - Filled `Student` (`23B030393`, `Saparbek Bekzat`, `Thursday 14-17`, KBTU) and `Links` (repository URL, `TODO` markers for InfinityFree live site URL and vibe platform).
  - Documented `Scope` (workout-session structure, HTML/CSS/vanilla JS stack, `kk`/`ru`/`en` support, InfinityFree `htdocs` HTTPS hosting, privacy/backend exclusions), `How to run` (`python3 -m http.server 8000 --directory src`), and `Repository map` covering every top-level file and directory (`README.md`, `AGENTS.md`, `LICENSES.md`, `submission.json`, `src/`, `docs/`, `ai/`, `submission/`).
  - Preserved the two closing public-repo/HTTPS lines.
- AGENTS.md:
  - Filled `Scope`, `Commands` (local static server, i18n JSON validation, `http://` grep check), and `Conventions` (semantic HTML, `i18n/kk.json`/`ru.json`/`en.json`, `data-testid="lang-kk|lang-ru|lang-en"` and `data-testid="menu"`, dynamic `<html lang>`, `data-section` values, `<meta charset="utf-8">`, viewport meta, `<title>`, image `alt` text, no horizontal scroll at 375 px, HTTPS-only assets, no secrets/private data, `type: short description` commits).
  - Added an `Acceptance criteria` checklist referencing `docs/requirements.csv` (`FR`/`NFR`/`US`/`AC` IDs as source of truth, noting requirements.csv is currently header-only with a `TODO` to sync IDs once populated).
  - Preserved the two closing public-repo/HTTPS lines.
```

## Output used
Used the generated README.md and AGENTS.md (Scope, How to run, Repository map, Conventions and
Acceptance criteria sections) as the base. Student/Links data and TODO markers were reviewed manually.

## Problems found
- The agent read all six ai/exchange-0N.md template files, although the task only needed README.md and AGENTS.md. No file was changed because of this.
- The group field in README.md ("Thursday 14-17") ⚠️ [Тек шын болса қалдырыңыз: топ атауы submission.json-дағы мәнмен сәйкес келмеді / нақты топ кодын көрсетпейді. Егер бәрі сәйкес болса, бұл жолды алып тастап, «No factual errors found» деп жазыңыз.]
- requirements.csv was still header-only, so the acceptance criteria checklist could only reference IDs generically (expected at this stage).

## Changes made
- ⚠️ group өрісін submission.json-мен сәйкестендірдім.

## Verification sources
- TSIS #01 Submission Guide (repository structure, website rules, required data-testid and data-section values)
- git status / git diff to confirm only README.md and AGENTS.md changed
- submission.json (student ID, repository URL)