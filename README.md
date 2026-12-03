# TSIS #01 personal website

## Student
- **ID:** 23B030393
- **Name:** Saparbek Bekzat
- **Group:** Thursday 14-17
- **University:** KBTU

## Links
- **Repository:** https://github.com/Bekzat707/tsis01-23B030393
- **Live site (InfinityFree, HTTPS):** https://23b030393.freedev.app
- **Vibe platform:** VS Code + Antigravity (local AI-assisted workflow; no cloud vibe URL)

## Scope
A static personal website for a KBTU student structured like a single workout session, built with HTML, CSS, and vanilla JavaScript (no backend, no frameworks) in Kazakh (`kk`), Russian (`ru`), and English (`en`), hosted on InfinityFree (`htdocs`, HTTPS only).

- **Included:**
  - **Warm-up:** introduction (`intro`)
  - **Main set:** education and subjects (`education`, `subjects`)
  - **Accessory set:** activities, projects, and an interactive interval timer (`activities`, `projects`)
  - **Cool-down:** plans, public contact method, and privacy notice (`plans`, `contact`, `privacy`)
  - Client-side `kk` / `ru` / `en` language switching backed by separate JSON translation files
- **Excluded:**
  - Private personal data (phone number, home address, grades/transcripts)
  - Backend services, databases, user authentication, or secrets

## How to run
Serve the `src/` folder locally with a static HTTP server:

```bash
python3 -m http.server 8000 --directory src
```

Then open `http://localhost:8000` in your browser.

## Repository map
- `README.md` — project overview, student details, links, scope, run instructions, and repository map.
- `AGENTS.md` — agent instructions, local commands, coding conventions, and acceptance criteria.
- `LICENSES.md` — third-party sources, owners, and licenses inventory.
- `submission.json` — structured submission metadata (student info, URLs, release tag, languages).
- `src/` — static website source files (`index.html`, CSS, JS, `i18n/` JSON locales, assets) deployed to `htdocs`.
- `docs/` — project documentation (`01_requirements.md`–`08_checkpoints.md`), `requirements.csv`, `tests.csv`, `diagrams/`, and `evidence/`.
- `ai/` — AI workflow exchange logs (`exchange-01.md`–`exchange-10.md`).
- `submission/` — final submission links and delivery notes (`02_Source.txt`, `04_Demo.txt`, `README.md`).

> This repository is public. Never commit passwords, tokens, test logins or private data.
> Every hosting platform and public URL used in this project must work over HTTPS.
