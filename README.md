# PyCraft — Python, without the noise

A simplified, beginner-friendly Python learning web app. It includes 49 original lessons across seven stages, a real in-browser Python editor, guided exercises, a scored quiz, and a searchable quick reference.

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## Production build

```bash
npm run build
npm run preview
```

The production site is generated in `dist/`.

## Learning flow

- **Home:** course overview and a direct route to the next unfinished lesson.
- **Learn:** searchable curriculum with stage and completion filters.
- **Lessons:** concise explanations, editable examples, key points, and completion tracking.
- **Practice:** free Python playground and eight output-checked exercises. Python is loaded from Pyodide only when the learner runs code.
- **Quiz:** twelve questions with validation, scoring, explanations, and a personal best.
- **Reference:** common built-in functions and string, list, dictionary, and set methods.

Progress and quiz scores are stored in this browser's `localStorage`. They do not sync across devices and are lost if browser site data is cleared.

External libraries, real database connections, and Django projects require the local setup described in their lessons. Standard Python examples execute in the browser through WebAssembly.

## Stack

React, TypeScript, Vite, React Router, Fira Sans/Fira Mono, and Pyodide. Basic PWA support is included through the manifest, icons, and a network-first navigation service worker.
