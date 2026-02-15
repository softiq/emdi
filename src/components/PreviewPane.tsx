import type { RefObject } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

interface PreviewPaneProps {
  markdown: string;
  previewRef: RefObject<HTMLDivElement>;
}

export function PreviewPane({ markdown, previewRef }: PreviewPaneProps) {
  return (
    <section className="preview-pane" aria-label="Markdown preview">
      <header className="pane-header">
        <h2>Preview</h2>
      </header>
      <div ref={previewRef} className="preview-content">
        <ReactMarkdown remarkPlugins={[remarkGfm]}>{markdown}</ReactMarkdown>
      </div>
    </section>
  );
}
