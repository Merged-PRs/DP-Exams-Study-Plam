# DP-800 Sprint

DP-800 Sprint is an unofficial, mobile-first study planner for Microsoft's SQL AI Developer Associate certification. It is a static-exportable Next.js application. Candidates can open and host the same read-only learning resource; progress is private to each browser unless a learner exports and shares a backup.

## Run locally

Requires Node.js 20.9 or later.

```sh
npm install
npm run dev
```

Open the URL printed by Next.js. If port 3000 is already in use, Next.js selects another port.

## Build and deploy

```sh
npm run build
```

The static site is written to `out/`. Deploy that directory to a static host over HTTPS. The included service worker requires HTTPS or localhost.

- **Netlify:** build command `npm run build`, publish directory `out`.
- **Vercel:** use the repository's Next.js build configuration and confirm the deployment serves the generated static output.
- **Other static hosts:** serve the contents of `out/` with SPA-friendly trailing-slash paths.

No server secrets are needed. There is no login, shared database, cloud sync, or public leaderboard. Add a backend and its security/privacy review before introducing shared learner accounts or synchronized personal progress.

## Learning content

- The syllabus is grouped by the three measured DP-800 domains and follows the official study guide linked from the app. Confirm the live guide before exam day because the outline can change.
- The study plan contains 30 sessions, initializes from the learner's local date, redistributes unfinished sessions when the exam date changes, and sizes session estimates to the selected daily study hours. The daily knowledge check selects five randomized questions from the current domain. Dates and progress are stored locally.
- The notes catalogue has 74 dedicated study topics aligned to the current DP-800 guide. Microsoft groups tables and columnstore indexes in one objective; this app splits them into two focused notes. Each topic note includes an explanation, design guidance, an example, a production caveat, an applied scenario, a self-check, and a related question with a source link. Beginner foundation notes remain available too.
- Labs / Practice maps all 74 current syllabus skills into separate topic workspaces (25 / 28 / 21 by domain), while retaining the detailed relational database design lab. Topic workspaces include a concept and scenario, platform/version setup profiles, a topic-specific example and practice editor, expected behavior, verification guidance, a hint and worked solution, a three-question knowledge check, and locally saved progress. A bounded scrollbar keeps the long lab catalog usable without making the page itself as tall as the full list. Four multi-phase capstones cover inventory, secure banking, a Data API Builder platform, and AI document search/RAG. Project source is separated into downloadable files where needed. The site does not execute SQL or cloud operations; run examples in the listed environment and verify the actual output yourself.
- The question pool contains 250 original, single-choice practice questions, distributed 90/90/70 across the three domains. The mock simulation selects 51 in a 19/19/13 domain mix and allows 120 minutes, navigation, review flags, submission, domain results, and missed-topic review. The simulation is community-authored and is not an official exam format or scaled score.
- Progress export/import uses JSON. Treat exported files as personal study data and share them only with the learner's consent.

## Author a question

Add original items to `app/expanded-questions.ts` with a unique ID, domain (`D1`, `D2`, or `D3`), topic, scenario prompt, four options, correct-option index, an explanation that teaches the distinction, an official reference URL, and difficulty. Keep distractors plausible, verify current product/version behavior against primary documentation, and never include recalled exam questions or dumps.

## Author a lesson

Add a typed entry to `lessonCatalog` in `app/sprint-app.tsx`. Include a concept overview, prerequisites or design reasoning, accurate runnable or explicitly illustrative T-SQL, line-by-line explanation, product/version caveat, comparisons, an applied scenario, 5–8 recap points, official links, and a self-check with an explanation. Update the resource and syllabus links only after opening the target page and confirming it supports the claim.

## Add a hands-on lab

Add or refine topic implementations in `app/skill-guides.ts` and `app/curriculum-lab.tsx`; keep the dashboard catalog and coverage matrix driven by the syllabus rather than duplicating a hand-maintained topic list. Add integrated capstones in `app/project-labs.tsx`. Keep completion states evidence-based: opening a lab is not practice or mastery. Use official product documentation, verify version boundaries, and state when SQL must be run outside the browser.

## Product boundaries

This repository does not claim production-grade identity, synchronized data, an editorially complete handbook, 250 questions, automated accessibility certification, or a completed release pipeline. Those require additional infrastructure, content review, and release work. The current app deliberately stores progress on-device and works without accounts.
