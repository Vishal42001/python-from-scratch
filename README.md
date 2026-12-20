# PyCraft Atlas

A local-first Python learning academy with 111 original lessons across 12 stages and 16 guided projects. It combines plain-English explanations, real in-browser Python execution, visual debugging, prerequisite-aware recommendations, spaced revision, private notes, and deterministic code review.

## Run locally

```bash
npm ci
npm run dev
```

Open the local URL printed by Vite.

## Production build

```bash
npm run build
npm run preview
```

The production site is generated in `dist/`. For Vercel, use the Vite framework preset, `npm ci` for installation, `npm run build` for the build command, and `dist` for the output directory.

## Learning features

- **Learn:** dependency-ordered core Python, standard-library automation, data and responsible AI, web applications and APIs, computer science, and interview preparation.
- **Lessons:** original explanations, runnable examples, prerequisites, bookmarks, private notes, and completion tracking. Thirty-two lessons currently add worked examples, common mistakes, predictions, and separately tracked coding checkpoints, including every intermediate and advanced curriculum stage.
- **Practice:** an autosaving Pyodide Python playground, eight output-checked exercises, per-exercise saved code, copy/download actions, and confirmed resets.
- **Project studio:** 16 guided builds across automation, data and AI, web and APIs, and computer science. Four flagship projects include detailed milestone guidance, automated checks, downloadable starter archives, rubrics, and reflection prompts. Browser-compatible projects execute real Python; framework and database projects provide honest local setup instructions.
- **Visual lab:** actual CPython execution tracing with replayable line events, locals, call stack, and output.
- **Rules-based tutor:** real Python AST inspection, concept search, and common traceback decoding. It does not claim to be AI or replace behavioral tests.
- **My path:** optional placement, adaptive recommendations from progress and quiz mistakes, spaced revision, milestone statistics, and saved lesson material.
- **Quiz and reference:** twelve explained foundation questions, nine four-question stage assessments with saved results and lesson-linked review, and a searchable built-in/method reference.

## Local-first data

Progress, notes, bookmarks, per-stage quiz results, placement recommendations, project milestones, and review schedules are stored in this browser under `pycraft-learning-progress-v1`. Playground, guided-exercise, lesson-checkpoint, and project code are autosaved in separate per-workspace keys. There is no account, cloud profile, or cross-device synchronization. The My Path page supports JSON export/import and explicit progress reset; clearing browser storage removes saved work.

External packages, real databases, web servers, and production services require the local setup described in the relevant lessons. Standard-library examples run in the browser through WebAssembly; Pyodide loads only when a Python tool is used.

## Stack

React, TypeScript, Vite, React Router, IBM Plex Sans, Azeret Mono, and Pyodide. Basic PWA support is included through the manifest, icons, and a network-first navigation service worker.
