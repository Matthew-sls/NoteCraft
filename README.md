# NoteCraft

A calm, flexible workspace for notes, maths, and chemistry. Built with React, TypeScript, and Vite.

## Run locally

```bash
npm install
npm run dev
```

## Current build

- Responsive dashboard and notebook/page navigation
- Create notebooks and pages
- Autosave notes to browser localStorage
- Search across page titles and note contents
- Favourite pages and copy note text
- Light/dark appearance toggle
- Basic arithmetic scratchpad (safe character allowlist; no external service)
- Starter chemistry element picker
- Browser spellcheck in the writing area

## Important limitations in this stage

- Data is stored in the current browser only. There is no cloud sync or account system yet.
- The editor currently uses a plain text/Markdown-friendly writing surface, not a full rich-text or infinite canvas engine.
- The AI button is a clearly labelled placeholder. No AI API is connected yet.
- The chemistry picker is a small starter reference, not the full periodic table.
- This is an early foundation; further stages will add proper document editing, maths/chemistry tools, and secure AI integration.

## Roadmap

1. Foundation and local notebook workspace
2. Rich editor, formatting, and infinite canvas interactions
3. Dedicated maths editor and step-by-step solving tools
4. Complete chemistry reference and calculators
5. AI writing/problem assistant with server-side API protection
6. Export/import, sync, accessibility, and testing
