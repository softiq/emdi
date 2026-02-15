# EMDI

EMDI is an interactive Markdown learning app.
You write Markdown on the left and see the rendered result in real time on the right.

It is designed for learning-by-doing: pick a syntax topic, read a short explanation, load an example, and practice directly in the editor.

## Features

- Real-time Markdown preview (`CommonMark + GFM`)
- Lesson panel with structured topics and examples
- Optional top lesson panel (show/hide)
- Resizable layout with draggable splitters:
  - Horizontal splitter between lesson panel and workspace
  - Vertical splitter between editor and preview
  - Double-click any splitter to reset to `50/50`
- Mobile-friendly mode with `Edit` / `Preview` switch
- Editor actions:
  - `Copy MD`
  - `Copy TXT`
  - `Save .md`
  - `Save .txt`
  - `Clear`
- Local persistence via `localStorage`:
  - Editor content
  - Selected lesson
  - Splitter sizes

## Lesson Coverage

The built-in lesson set includes:

1. Headings
2. Paragraphs and line breaks
3. Emphasis (bold/italic)
4. Blockquotes
5. Ordered and unordered lists
6. Task lists
7. Links
8. Images
9. Inline code
10. Fenced code blocks
11. Horizontal rules
12. Escaping characters
13. Strikethrough
14. Tables
15. Autolinks and URLs

## Tech Stack

- React 18
- TypeScript
- Vite
- `react-markdown`
- `remark-gfm`

## Getting Started

### Prerequisites

- Node.js 18+ (recommended)
- npm

### Install

```bash
npm install
```

### Run Dev Server

```bash
npm run dev
```

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## How to Use

1. Start the app.
2. Pick a lesson in the top panel.
3. Read syntax + example + prompt.
4. Click `Load example` or write your own Markdown.
5. Watch the preview update instantly.
6. Copy or export your content when done.

## Project Structure

```text
src/
  components/
    EditorPane.tsx
    LessonDetail.tsx
    LessonList.tsx
    PreviewPane.tsx
    TopLearningPanel.tsx
  data/
    lessons.ts
  utils/
    plainTextFromPreview.ts
    storage.ts
  App.tsx
  App.css
  main.tsx
  types.ts
```

## Contributing

Contributions are welcome.

If you want to contribute:

1. Fork the repository
2. Create a branch
3. Make focused changes
4. Run `npm run build`
5. Open a Pull Request with a clear description

Please also review `AGENTS.md` for project conventions and non-breaking behavior rules.

## Roadmap

Potential next steps:

- More lesson content and exercises
- Optional additional writing modes (future)
- Improved onboarding and progress tracking

## License

This project is licensed under the MIT License.
See `/Users/miguel/Programmering/Emdi/LICENSE` for details.
