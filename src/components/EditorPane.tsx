import type { CopyType } from '../types';

interface EditorPaneProps {
  markdown: string;
  onChangeMarkdown: (value: string) => void;
  onCopyMarkdown: () => void;
  onCopyPlainText: () => void;
  onSaveMarkdownFile: () => void;
  onSavePlainTextFile: () => void;
  onClearEditor: () => void;
  copyFeedback: CopyType | null;
}

function CopyIcon() {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" focusable="false">
      <rect x="9" y="9" width="11" height="11" rx="2" ry="2" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <rect x="4" y="4" width="11" height="11" rx="2" ry="2" fill="none" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  );
}

export function EditorPane({
  markdown,
  onChangeMarkdown,
  onCopyMarkdown,
  onCopyPlainText,
  onSaveMarkdownFile,
  onSavePlainTextFile,
  onClearEditor,
  copyFeedback,
}: EditorPaneProps) {
  return (
    <section className="editor-pane" aria-label="Markdown editor">
      <header className="pane-header pane-header-wrap">
        <h2>Editor</h2>
        <div className="editor-actions">
          <button type="button" className="copy-button" onClick={onCopyMarkdown}>
            <CopyIcon />
            <span>{copyFeedback === 'markdown' ? 'Copied' : 'Copy MD'}</span>
          </button>
          <button type="button" className="copy-button" onClick={onCopyPlainText}>
            <CopyIcon />
            <span>{copyFeedback === 'plain' ? 'Copied' : 'Copy TXT'}</span>
          </button>
          <button type="button" className="copy-button" onClick={onSaveMarkdownFile}>
            <span>Save .md</span>
          </button>
          <button type="button" className="copy-button" onClick={onSavePlainTextFile}>
            <span>Save .txt</span>
          </button>
          <button type="button" className="copy-button clear-button" onClick={onClearEditor}>
            <span>Clear</span>
          </button>
        </div>
      </header>
      <label htmlFor="markdown-editor" className="sr-only">
        Markdown editor input
      </label>
      <textarea
        id="markdown-editor"
        className="editor-input"
        value={markdown}
        onChange={(event) => onChangeMarkdown(event.target.value)}
        spellCheck={false}
        placeholder="Write Markdown here..."
      />
    </section>
  );
}
