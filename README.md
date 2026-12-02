# NoteCraft

A modular digital study notebook built with React, TypeScript, Vite, TipTap, and Math.js.

## Run locally

1. Install Node.js 20 or newer.
2. Clone this repository and install packages:

```bash
git clone https://github.com/Matthew-sls/NoteCraft.git
cd NoteCraft
npm install
```

3. Copy `.env.example` to `.env` and add your own server-side AI key if you want the AI companion.
4. Start the frontend and API together:

```bash
npm run dev
```

Open the local Vite address printed in your terminal.

## Stage 2 features

- **Rich text editor:** headings, bold, italic, underline, strike-through, highlights, lists, quotes, code blocks, alignment, links, undo/redo, and browser spellcheck language selection.
- **Infinite canvas:** pan, zoom, movable text blocks, sticky notes, and freehand pen/eraser. Canvas data is saved locally per page.
- **Math studio:** scientific expression evaluation, linear and quadratic equation walkthroughs, local function plotting, and a LaTeX equation typesetter with KaTeX preview.
- **Chemistry studio:** searchable 118-element periodic table, formula parsing and molar-mass calculation, school-level reaction balancing, moles, concentration, dilution, pH, and percentage-yield calculators.
- **AI companion:** page-aware tutor modes for explaining, diagnosing, summarising, organising, improving writing, quizzes, and flashcards. AI requests are sent through a server endpoint; the API key is never placed in browser code.
- Global command palette with Ctrl/⌘ + K navigation and page search.\n- Existing notebook and page data continues to use browser localStorage.

## AI setup

The AI companion is optional. Copy `.env.example` to `.env` and set:

- `OPENAI_API_KEY` — your own API key
- `OPENAI_MODEL` — optional model override
- `OPENAI_BASE_URL` — optional compatible API endpoint override

Restart `npm run dev` after changing environment variables. Never commit your real `.env` file. Page content is sent to your configured AI provider only when you submit a request. The local API applies a basic per-IP request limit. Before exposing the API server publicly, add authentication, origin restrictions, and deployment-specific security controls.

## Current limitations

- Local-first only: there is no login, cross-device sync, or collaborative editing yet.
- Canvas items and ink are saved in localStorage. This is a first interactive canvas implementation, not yet a high-performance infinite whiteboard engine.
- Browser spellcheck depends on the dictionaries installed in the user's browser/operating system; advanced grammar suggestions and custom dictionaries still need a dedicated language service.
- Handwriting recognition is not implemented yet.
- Equation solving currently covers common one-variable linear and quadratic forms. The graph is a 2D function plot, not a full CAS.
- Reaction balancing searches for small positive integer coefficients and is intended for typical school equations. It does not yet cover ionic half-reactions or redox balancing.
- Element cards include atomic number, symbol, name, approximate atomic mass, group/period where applicable, category, and an Aufbau-based electron-configuration estimate. Some transition-metal and heavy-element configurations have exceptions and should be checked against a trusted reference.
- AI features require a separately configured API key and incur provider usage costs. No AI key is included in this repository.
- PDF/DOCX export, imports, version history, collaboration, comments, folders, and cloud sync remain future stages.

## Roadmap

1. Foundation and local notebook workspace — complete
2. Rich editor, interactive canvas, maths/chemistry studios, and secure AI integration path — implemented in this stage
3. Storage engine, version history, export/import, templates, and more robust search
4. Cloud accounts, sync, collaboration, and comments
5. Advanced handwriting recognition, grammar service, and expanded maths/chemistry engines
6. Accessibility, automated tests, performance tuning, and release hardening
