<div align="center">

<img src="./docs/assets/meridian-hero.gif" alt="Meridian Data Academy — DP-700 & DP-800 Certification Workspace" width="100%" />

<br />
<br />

# Meridian Data Academy

**Enterprise-grade certification preparation platform for Microsoft DP-700 (*Fabric Data Engineer Associate*) and DP-800 (*SQL AI Developer Associate*).**

[![Next.js 15](https://img.shields.io/badge/Next.js-15.5-022b26?style=flat-square&logo=nextdotjs&logoColor=f1f9f7)](https://nextjs.org/)
[![React 19](https://img.shields.io/badge/React-19-004f46?style=flat-square&logo=react&logoColor=f1f9f7)](https://react.dev/)
[![TypeScript 5.9](https://img.shields.io/badge/TypeScript-5.9-437742?style=flat-square&logo=typescript&logoColor=f1f9f7)](https://www.typescriptlang.org/)
[![Tailwind CSS v4](https://img.shields.io/badge/Tailwind_CSS-v4-004f46?style=flat-square&logo=tailwindcss&logoColor=f1f9f7)](https://tailwindcss.com/)
[![Color Palette](https://img.shields.io/badge/Palette-Haishoku_S%C5%8Dkan_II--174-022b26?style=flat-square)](https://www.haishokusokan.com/palettes/v2/174)

</div>

---

## Why This Project Exists

Preparing for modern Microsoft data certifications requires more than reading documentation or memorizing flashcards. Candidates preparing for **DP-700** (*Implementing Data Engineering Solutions Using Microsoft Fabric*) and **DP-800** (*Developing AI-Enabled Database Solutions*) need to connect **measured syllabus objectives**, **architecture trade-offs**, **runnable code**, **applied lab workflows**, and **timed exam simulation** in one calm, structured workspace—without logins, subscriptions, or noisy distractions.

**Meridian Data Academy** bridges that gap as a zero-backend, browser-persistent learning environment where every syllabus bullet maps to technical study notes, hands-on practice, original scenario questions, and measurable domain readiness analytics.

---

## Live Workspace Tour

<div align="center">
  <img src="./docs/assets/workspace-tour.gif" alt="Interactive walkthrough of Meridian Data Academy across Layer 1 Certification Hub and Layer 2 Workspace views" width="100%" />
</div>

### Two-Layer Architecture

1. **Layer 1 — Certification Selection & Overview Hub** (`app/components/CertificationHub.tsx`)
   - Side-by-side overview of **DP-700** and **DP-800** with live per-exam telemetry read independently from `localStorage`.
   - Cross-certification readiness SVG comparison chart (`Plan Completion`, `Syllabus Confidence`, `Practice Average`).
   - One-click launch or resume directly into either workspace (`Overview`, `Mock Exam`, or `Syllabus`).
2. **Layer 2 — Individual Certification Learning Workspace** (`app/sprint-app.tsx`)
   - Persistent active-certification banner and sidebar keeping the selected exam (`DP-700` or `DP-800`) visible across all 10 workspace modules.
   - Instant switching between tracks while preserving completely isolated study progress, schedules, missed-question queues, and lab states.

---

## Certification Coverage Matrix

| Track | Official Exam | Measured Skills | Question Bank | Timed Mock Exam | Hands-On Labs | Local Storage Key |
| :--- | :--- | :---: | :---: | :---: | :---: | :--- |
| **DP-700** | *Implementing Data Engineering Solutions Using Microsoft Fabric* | **54** skills (`3` domains) | **60** questions (`20 / 20 / 20`) | **51 Qs** · `100 min` (`17 / 17 / 17`) | **30** Fabric exercises & **13** module tracks | `dp700-sprint-v1` |
| **DP-800** | *Developing AI-Enabled Database Solutions* | **74** skills (`3` domains) | **250** questions (`90 / 90 / 70`) | **51 Qs** · `120 min` (`19 / 19 / 13`) | **74** topic labs + **4** multi-phase capstones | `dp800-sprint-v1` & `dp800-labs-v1` |

---

## Core Capabilities Across All 10 Workspace Views

- **Overview**: Daily next-session checklist, 4 key KPI metrics, SVG **Domain Readiness Matrix** (`Plan %`, `Syllabus %`, `Accuracy %`), and a 14-day study cadence heatmap.
- **30-Session Study Plan**: Domain-balanced schedule scaled to your daily study hours; automatically redistributes unfinished sessions before your target exam date (`Rebalance remaining`).
- **Interactive Syllabus**: Expandable `D1` / `D2` / `D3` objective groups with live search, per-domain progress bars, and direct navigation from any skill chip into its study note.
- **Technical Study Notes**: Concept overviews, architectural rationale, syntax-clean T-SQL / PySpark / KQL code blocks with copy feedback, side-by-side design comparison tables, production traps, worked scenario checks, and verified Microsoft Learn references.
- **Question Bank**: Full-text search, domain/difficulty/missed-status filters, inline answer checking with detailed behavioral explanations, and automatic missed-item queueing.
- **Daily Quiz & Timed Mock Exam**: Randomized 5-question domain checks plus a full 51-question weighted exam simulation with countdown timer, interactive question map, review flagging, inline submission confirmation, and post-exam domain breakdown.
- **Progress & Analytics**: Custom SVG **Score Trajectory Chart** with a 70% readiness benchmark line, exam schedule controls, missed-question review queue, JSON export/import with schema validation, and inline two-step reset confirmation.
- **Curated Resources**: Recommended learning sequence, official Microsoft Learn Paths & Modules, Microsoft Practice Assessment links, and exam interface sandbox links.

---

## Evidence-Based Lab & Capstone Workflow

<div align="center">
  <img src="./docs/assets/lab-workflow.gif" alt="Evidence-based 5-stage lab workflow and mastery state machine" width="100%" />
</div>

### DP-800 Topic Labs (`74`) & Capstones (`4`)
Every measured DP-800 syllabus bullet maps to its own structured lab workspace (`app/labs.tsx`, `app/lab-dashboard.tsx`, `app/curriculum-lab.tsx`) alongside four end-to-end capstone builds (`app/project-labs.tsx`):
1. **Enterprise Inventory Database** (`D1`) — Append-only ledger movements, transactional stored procedures, views, and constraint tests.
2. **Secure Banking Database** (`D2`) — Object permissions, Row-Level Security predicates, Dynamic Data Masking, Auditing, and Always Encrypted guidance.
3. **Database API Platform** (`D2`) — Multi-file schema + Data API builder (`dab-config.json`) REST & GraphQL exposure with PowerShell verification.
4. **AI-Powered Document Search & RAG** (`D3`) — Chunked schema, `vector(3)` exact kNN ranking (`VECTOR_DISTANCE`), hybrid lexical retrieval, and Azure AI Foundry embedding deployment gates.

> **Honest Execution Boundary:** This application deliberately does **not** fabricate SQL or Fabric runtime output in the browser. All code pads and downloadable scripts clearly state the target engine (*SQL Server 2025 Developer*, *Azure SQL*, *Data API builder CLI*, or *Microsoft Fabric*) where you run and verify real results.

---

## Color Architecture — Haishoku Sōkan Palette II-174

The interface applies **Palette II-174** from Sanzō Wada’s *A Dictionary of Color Combinations, Vol. 2*, curated via [Haishoku Sōkan](https://www.haishokusokan.com/palettes/v2/174) and generated as Tailwind CSS v4 tokens in `app/globals.css`:

| Wada Color | Hex | Role in Interface |
| :--- | :--- | :--- |
| **Dusky Green** | `#004f46` | Primary interactive UI, active exam indicator, study plan progress bars |
| **Cossack Green** | `#437742` | Verified syllabus mastery, passing trajectory benchmarks, DP-800 track accents |
| **White** | `#ffffff` | Clean card surfaces paired with high-contrast neutral derived tokens (`#f1f9f7` light / `#0b1110` dark) |

---

## Run Locally

Requires **Node.js 20.9+** and **npm**.

```sh
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.
- Jump directly to Layer 1 Hub: `http://localhost:3000/`
- Deep-link into a workspace: `http://localhost:3000/?cert=dp700` or `http://localhost:3000/?cert=dp800`

### Type Check & Production Build

```sh
npm run lint      # Runs tsc --noEmit
npm run build     # Builds standalone Next.js production output in .next/standalone
npm start         # Serves production build
```

No server secrets, API keys, or external databases are required. Learner progress is persisted strictly in the user's browser (`dp700-sprint-v1`, `dp800-sprint-v1`, `dp800-labs-v1`, `dp800-dark-mode`) with JSON export/import for portability.

---

## Project Structure

```text
app/
├── components/
│   ├── AcademyCharts.tsx       # Accessible SVG comparison, domain readiness & score trajectory charts
│   └── CertificationHub.tsx    # Layer 1: Certification selection & cross-exam overview hub
├── data/
│   ├── dp700-curriculum.ts     # 54 DP-700 skills, 13 Fabric modules, 30-day plan, 13 lessons & resources
│   ├── dp700-questions.ts      # 60 original DP-700 scenario questions (20 D1 / 20 D2 / 20 D3)
│   └── dp800-curriculum.ts     # 74 DP-800 skills, 30-day plan, foundation lessons & Microsoft Learn paths
├── sprint-app.tsx              # Layer 2 workspace shell, quiz engine, mock exam, notes, analytics & state
├── expanded-questions.ts       # 250 original DP-800 questions (90 D1 / 90 D2 / 70 D3)
├── skill-guides.ts             # 74 topic-specific guides, code examples, caveats & lab scenarios
├── labs.tsx                    # Relational database design lab & lab workspace router
├── lab-dashboard.tsx           # Searchable 74-lab catalog & domain coverage matrix
├── curriculum-lab.tsx          # Environment-specific 5-tab topic lab workspace
├── project-labs.tsx            # 4 multi-phase cross-domain capstone projects
├── types.ts                    # Shared TypeScript interfaces across certifications & telemetry
├── globals.css                 # Haishoku Sōkan II-174 Tailwind v4 theme & layout styles
└── labs.css                    # Lab catalog, editor, and capstone workspace styles
```

---

## Authoring Content

- **Add DP-700 Questions or Lessons**: Update `app/data/dp700-questions.ts` and `dp700LessonCatalog` in `app/data/dp700-curriculum.ts`.
- **Add DP-800 Questions or Topic Guides**: Add original single-choice items (never recalled exam dumps) to `app/expanded-questions.ts` and technical walkthroughs to `app/skill-guides.ts`.
- **Add Integrated Capstone Projects**: Add new multi-phase builds (`architecture`, `setup`, `build`, `test`, `deploy`) in `app/project-labs.tsx`.

---

## Disclaimer & Product Boundaries

**Meridian Data Academy** is an independent community study platform and is **not affiliated with, endorsed by, or sponsored by Microsoft**. Official certification outlines, passing scores, and exam policies can change; always confirm live requirements on [Microsoft Learn](https://learn.microsoft.com/en-us/credentials/). Practice questions and timed simulations are original study material and do not represent official Microsoft scaled scores.
