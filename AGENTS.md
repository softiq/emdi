# AGENTS.md

## 1. Purpose
EMDI is a web app for learning Markdown by writing in an editor and seeing real-time rendering side by side. The app should be easy to understand, fast to use, and easy to extend.

Primary goals in v1:
1. Teach Markdown syntax (CommonMark + GFM).
2. Show immediate output in preview.
3. Provide course-like guidance through an optional top lesson panel.

## 2. Product Scope
In scope (v1):
1. React + Vite + TypeScript (SPA).
2. Left editor and right preview on desktop, Edit/Preview switch on mobile.
3. Top panel with lessons (show/hide).
4. Draggable layout handles:
5. Horizontal handle between top panel and workspace.
6. Vertical handle between editor and preview.
7. Double-click on a handle resets that split to 50/50.
8. Editor actions: `Copy MD`, `Copy TXT`, `Save .md`, `Save .txt`, `Clear`.
9. Local persistence with `localStorage` for editor content, selected lesson, and split sizes.
10. English UI and English lesson content.

Out of scope (v1):
1. Backend, authentication, database.
2. Multi-user real-time sync.
3. HTML training mode or other formats (may come later).

## 3. Technical Principles
1. Keep implementation simple and data-driven.
2. Prefer explicit TypeScript types over implicit behavior.
3. Keep components small with clear responsibilities.
4. Avoid adding dependencies unless existing code cannot reasonably solve the need.
5. Security first: do not enable unsanitized raw HTML rendering in Markdown preview.

## 4. Architecture and Key Files
- App state and core behavior: `src/App.tsx`
- Styling and layout: `src/App.css`
- Lesson content: `src/data/lessons.ts`
- Top panel container: `src/components/TopLearningPanel.tsx`
- Lesson list: `src/components/LessonList.tsx`
- Lesson detail: `src/components/LessonDetail.tsx`
- Editor: `src/components/EditorPane.tsx`
- Preview: `src/components/PreviewPane.tsx`
- Plain-text extraction: `src/utils/plainTextFromPreview.ts`
- LocalStorage helpers: `src/utils/storage.ts`
- Shared types: `src/types.ts`

## 5. Behaviors That Must Not Break
1. The top panel is open by default on first load.
2. Switching lessons must not auto-overwrite editor content.
3. `Load example` is explicit overwrite and warns when editor already has content.
4. Editor content auto-saves to `localStorage`.
5. Saved content restores on return.
6. Preview updates live while typing.
7. `Copy MD` copies exact raw editor text.
8. `Copy TXT` should match rendered output as closely as possible.
9. `Save .md` exports raw Markdown to file.
10. `Save .txt` exports plain text to file.
11. `Clear` empties the editor while preserving other app state.
12. Both splitters must support drag and double-click reset to 50/50.
13. Split sizes must persist in `localStorage`.
14. Mobile mode must remain usable through Edit/Preview switch.
15. The app shell should fill the viewport and avoid global page scroll.
16. Scrolling should happen inside containers, not at page level.

## 6. Coding Standards
1. Use TypeScript with strict mindset.
2. Prefer functional React components.
3. Keep components focused and small.
4. Name variables after domain behavior, not visual implementation details.
5. Avoid magic values; centralize when practical.
6. Add comments only when intent is not obvious from code.
7. Use ASCII in code and docs unless a strong reason requires otherwise.

## 7. UI/UX and Accessibility
1. Use semantic interactive elements (`button` etc.) for clickable controls.
2. Add labels and ARIA attributes where needed.
3. Maintain visible focus states and adequate contrast.
4. Provide clear action feedback (for example `Copied`).
5. Splitters should be keyboard-adjustable and use `role="separator"`.
6. Responsive behavior is required, not optional.

## 8. Data and Content
1. Lessons are stored locally in `src/data/lessons.ts`.
2. Each lesson must include:
3. `id`
4. `title`
5. `summary`
6. `syntax`
7. `exampleMarkdown`
8. `exercisePrompt`
9. `starterMarkdown`
10. New lessons should follow the same structure and English style used in v1.

## 9. Local Storage Keys
1. `emdi.editor.markdown`
2. `emdi.selectedLessonId`
3. `emdi.layout.topPanelPercent`
4. `emdi.layout.editorPercent`

## 10. Security
1. Do not enable raw HTML rendering without explicit product decision.
2. Do not commit secrets or API keys.
3. Validate external URL flows if new features add URL handling.

## 11. Git and Repository Hygiene
1. Follow `.gitignore`.
2. Do not commit `node_modules`, `dist`, caches, or build artifacts.
3. Commit source code, configuration, and documentation.

## 12. Agent Workflow
1. Read this file first.
2. Prefer small, targeted changes.
3. Always verify with build/test after code changes.
4. Report what changed, why it changed, and how it was verified.
5. If critical information is missing for a decision, ask one question at a time.

## 13. Commands
Install dependencies:
```bash
npm install
```

Start dev server:
```bash
npm run dev
```

Build production:
```bash
npm run build
```

Preview build:
```bash
npm run preview
```

## 14. Definition of Done
A change is done when:
1. Functional requirements are met.
2. No regressions in core flow (write, preview, lesson selection, copy, export, clear, resize, mobile switch).
3. `npm run build` passes.
4. Code follows this AGENTS.md.
5. Documentation is updated if behavior or structure changed.

## 15. Future Direction
1. Keep lesson model generic so additional formats can be added later.
2. If a new format (for example HTML) is added, implement it as a separate mode with its own parser/render policy.
3. Continue separating content data from presentation logic.
