import { useEffect, useMemo, useRef, useState } from 'react';
import { EditorPane } from './components/EditorPane';
import { PreviewPane } from './components/PreviewPane';
import { TopLearningPanel } from './components/TopLearningPanel';
import { defaultLesson, defaultLessonId, lessons } from './data/lessons';
import type { CopyType, MobileView } from './types';
import { plainTextFromPreview } from './utils/plainTextFromPreview';
import { loadFromStorage, saveToStorage, STORAGE_KEYS } from './utils/storage';

const TOP_PANEL_MIN_PERCENT = 20;
const TOP_PANEL_MAX_PERCENT = 80;
const EDITOR_MIN_PERCENT = 20;
const EDITOR_MAX_PERCENT = 80;
const SPLITTER_KEYBOARD_STEP = 2;
const DEFAULT_SPLIT_PERCENT = 50;

type DragKind = 'horizontal' | 'vertical' | null;

interface DragState {
  kind: Exclude<DragKind, null>;
  startPointer: number;
  startPercent: number;
}

function clampPercent(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

function getInitialLessonId(): string {
  const savedLessonId = loadFromStorage(STORAGE_KEYS.selectedLessonId);
  if (!savedLessonId) {
    return defaultLessonId;
  }

  const lessonExists = lessons.some((lesson) => lesson.id === savedLessonId);
  return lessonExists ? savedLessonId : defaultLessonId;
}

function getInitialMarkdown(selectedLessonId: string): string {
  const savedMarkdown = loadFromStorage(STORAGE_KEYS.editorMarkdown);
  if (savedMarkdown !== null) {
    return savedMarkdown;
  }

  const selectedLesson = lessons.find((lesson) => lesson.id === selectedLessonId) ?? defaultLesson;
  return selectedLesson.starterMarkdown;
}

function getInitialSplitPercent(
  storageKey: string,
  minPercent: number,
  maxPercent: number,
  defaultPercent: number,
): number {
  const storedValue = loadFromStorage(storageKey);
  if (!storedValue) {
    return defaultPercent;
  }

  const parsed = Number.parseFloat(storedValue);
  if (!Number.isFinite(parsed)) {
    return defaultPercent;
  }

  return clampPercent(parsed, minPercent, maxPercent);
}

export default function App() {
  const initialLessonIdRef = useRef<string>(getInitialLessonId());
  const [isTopPanelOpen, setIsTopPanelOpen] = useState(true);
  const [selectedLessonId, setSelectedLessonId] = useState<string>(initialLessonIdRef.current);
  const [markdown, setMarkdown] = useState<string>(() =>
    getInitialMarkdown(initialLessonIdRef.current),
  );
  const [topPanelPercent, setTopPanelPercent] = useState<number>(() =>
    getInitialSplitPercent(
      STORAGE_KEYS.topPanelPercent,
      TOP_PANEL_MIN_PERCENT,
      TOP_PANEL_MAX_PERCENT,
      DEFAULT_SPLIT_PERCENT,
    ),
  );
  const [editorPercent, setEditorPercent] = useState<number>(() =>
    getInitialSplitPercent(
      STORAGE_KEYS.editorPercent,
      EDITOR_MIN_PERCENT,
      EDITOR_MAX_PERCENT,
      DEFAULT_SPLIT_PERCENT,
    ),
  );
  const [mobileView, setMobileView] = useState<MobileView>('edit');
  const [copyFeedback, setCopyFeedback] = useState<CopyType | null>(null);
  const [dragKind, setDragKind] = useState<DragKind>(null);
  const previewRef = useRef<HTMLDivElement>(null);
  const layoutRef = useRef<HTMLDivElement>(null);
  const workspaceRef = useRef<HTMLElement>(null);
  const dragStateRef = useRef<DragState | null>(null);

  const selectedLesson = useMemo(
    () => lessons.find((lesson) => lesson.id === selectedLessonId) ?? defaultLesson,
    [selectedLessonId],
  );

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.editorMarkdown, markdown);
  }, [markdown]);

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.selectedLessonId, selectedLessonId);
  }, [selectedLessonId]);

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.topPanelPercent, String(topPanelPercent));
  }, [topPanelPercent]);

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.editorPercent, String(editorPercent));
  }, [editorPercent]);

  useEffect(() => {
    if (!copyFeedback) {
      return;
    }

    const timeoutId = window.setTimeout(() => {
      setCopyFeedback(null);
    }, 1400);

    return () => {
      window.clearTimeout(timeoutId);
    };
  }, [copyFeedback]);

  useEffect(() => {
    if (!dragKind) {
      return;
    }

    const bodyClass = dragKind === 'horizontal' ? 'is-row-resizing' : 'is-col-resizing';
    document.body.classList.add(bodyClass);

    const onPointerMove = (event: PointerEvent) => {
      const dragState = dragStateRef.current;
      if (!dragState) {
        return;
      }

      if (dragState.kind === 'horizontal') {
        const rect = layoutRef.current?.getBoundingClientRect();
        if (!rect || rect.height <= 0) {
          return;
        }

        const deltaPercent = ((event.clientY - dragState.startPointer) / rect.height) * 100;
        setTopPanelPercent(
          clampPercent(
            dragState.startPercent + deltaPercent,
            TOP_PANEL_MIN_PERCENT,
            TOP_PANEL_MAX_PERCENT,
          ),
        );
      }

      if (dragState.kind === 'vertical') {
        const rect = workspaceRef.current?.getBoundingClientRect();
        if (!rect || rect.width <= 0) {
          return;
        }

        const deltaPercent = ((event.clientX - dragState.startPointer) / rect.width) * 100;
        setEditorPercent(
          clampPercent(dragState.startPercent + deltaPercent, EDITOR_MIN_PERCENT, EDITOR_MAX_PERCENT),
        );
      }
    };

    const onPointerUp = () => {
      dragStateRef.current = null;
      setDragKind(null);
    };

    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);

    return () => {
      document.body.classList.remove(bodyClass);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
    };
  }, [dragKind]);

  useEffect(() => {
    if (!isTopPanelOpen && dragKind === 'horizontal') {
      dragStateRef.current = null;
      setDragKind(null);
    }
  }, [isTopPanelOpen, dragKind]);

  const toggleTopPanel = () => {
    setIsTopPanelOpen((prev) => !prev);
  };

  const selectLesson = (lessonId: string) => {
    setSelectedLessonId(lessonId);
  };

  const loadLessonExample = () => {
    const lessonStarter = selectedLesson.starterMarkdown;
    const hasUserText = markdown.trim().length > 0;
    const isSameAsStarter = markdown === lessonStarter;

    if (hasUserText && !isSameAsStarter) {
      const shouldReplace = window.confirm(
        'Replace current editor content with this lesson example? This will overwrite your current text.',
      );

      if (!shouldReplace) {
        return;
      }
    }

    setMarkdown(lessonStarter);
    setMobileView('edit');
  };

  const writeClipboardText = async (value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      return;
    } catch {
      const fallback = document.createElement('textarea');
      fallback.value = value;
      fallback.setAttribute('readonly', 'true');
      fallback.style.position = 'absolute';
      fallback.style.left = '-9999px';
      document.body.appendChild(fallback);
      fallback.select();
      document.execCommand('copy');
      document.body.removeChild(fallback);
    }
  };

  const copyMarkdown = async () => {
    await writeClipboardText(markdown);
    setCopyFeedback('markdown');
  };

  const copyPlainText = async () => {
    const plain = plainTextFromPreview(previewRef.current, markdown);
    await writeClipboardText(plain);
    setCopyFeedback('plain');
  };

  const downloadTextFile = (filename: string, content: string, mimeType: string) => {
    const blob = new Blob([content], { type: `${mimeType};charset=utf-8` });
    const objectUrl = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = objectUrl;
    link.download = filename;
    link.click();
    window.URL.revokeObjectURL(objectUrl);
  };

  const saveMarkdownFile = () => {
    downloadTextFile('emdi-note.md', markdown, 'text/markdown');
  };

  const savePlainTextFile = () => {
    const plain = plainTextFromPreview(previewRef.current, markdown);
    downloadTextFile('emdi-note.txt', plain, 'text/plain');
  };

  const clearEditor = () => {
    setMarkdown('');
    setMobileView('edit');
  };

  const resetHorizontalSplit = () => {
    setTopPanelPercent(DEFAULT_SPLIT_PERCENT);
  };

  const resetVerticalSplit = () => {
    setEditorPercent(DEFAULT_SPLIT_PERCENT);
  };

  const beginHorizontalDrag = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!isTopPanelOpen) {
      return;
    }

    event.preventDefault();
    dragStateRef.current = {
      kind: 'horizontal',
      startPointer: event.clientY,
      startPercent: topPanelPercent,
    };
    setDragKind('horizontal');
  };

  const beginVerticalDrag = (event: React.PointerEvent<HTMLDivElement>) => {
    event.preventDefault();
    dragStateRef.current = {
      kind: 'vertical',
      startPointer: event.clientX,
      startPercent: editorPercent,
    };
    setDragKind('vertical');
  };

  const handleHorizontalSplitterKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (!isTopPanelOpen) {
      return;
    }

    if (event.key === 'ArrowUp') {
      event.preventDefault();
      setTopPanelPercent((current) =>
        clampPercent(current - SPLITTER_KEYBOARD_STEP, TOP_PANEL_MIN_PERCENT, TOP_PANEL_MAX_PERCENT),
      );
    }

    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setTopPanelPercent((current) =>
        clampPercent(current + SPLITTER_KEYBOARD_STEP, TOP_PANEL_MIN_PERCENT, TOP_PANEL_MAX_PERCENT),
      );
    }
  };

  const handleVerticalSplitterKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      setEditorPercent((current) =>
        clampPercent(current - SPLITTER_KEYBOARD_STEP, EDITOR_MIN_PERCENT, EDITOR_MAX_PERCENT),
      );
    }

    if (event.key === 'ArrowRight') {
      event.preventDefault();
      setEditorPercent((current) =>
        clampPercent(current + SPLITTER_KEYBOARD_STEP, EDITOR_MIN_PERCENT, EDITOR_MAX_PERCENT),
      );
    }
  };

  const layoutStyle = isTopPanelOpen
    ? {
        gridTemplateRows: `${topPanelPercent}% var(--splitter-size) calc(${100 - topPanelPercent}% - var(--splitter-size))`,
      }
    : undefined;

  const workspaceStyle = {
    gridTemplateColumns: `${editorPercent}% var(--splitter-size) calc(${100 - editorPercent}% - var(--splitter-size))`,
  };

  return (
    <div className="app-shell">
      <div
        ref={layoutRef}
        className={isTopPanelOpen ? 'resizable-layout' : 'resizable-layout panel-collapsed'}
        style={layoutStyle}
      >
        <TopLearningPanel
          isOpen={isTopPanelOpen}
          lessons={lessons}
          selectedLessonId={selectedLesson.id}
          onToggle={toggleTopPanel}
          onSelectLesson={selectLesson}
          onLoadExample={loadLessonExample}
        />

        {isTopPanelOpen ? (
          <div
            role="separator"
            aria-orientation="horizontal"
            aria-label="Resize lesson panel"
            aria-valuemin={TOP_PANEL_MIN_PERCENT}
            aria-valuemax={TOP_PANEL_MAX_PERCENT}
            aria-valuenow={Math.round(topPanelPercent)}
            tabIndex={0}
            className="splitter splitter-horizontal"
            onPointerDown={beginHorizontalDrag}
            onKeyDown={handleHorizontalSplitterKeyDown}
            onDoubleClick={resetHorizontalSplit}
          />
        ) : null}

        <section className="workspace-region">
          <div className="mobile-switch" role="tablist" aria-label="Editor and preview view switch">
            <button
              type="button"
              className={mobileView === 'edit' ? 'mobile-tab is-active' : 'mobile-tab'}
              aria-selected={mobileView === 'edit'}
              role="tab"
              onClick={() => setMobileView('edit')}
            >
              Edit
            </button>
            <button
              type="button"
              className={mobileView === 'preview' ? 'mobile-tab is-active' : 'mobile-tab'}
              aria-selected={mobileView === 'preview'}
              role="tab"
              onClick={() => setMobileView('preview')}
            >
              Preview
            </button>
          </div>

          <main ref={workspaceRef} className="workspace" style={workspaceStyle}>
            <div className={mobileView === 'edit' ? 'workspace-pane' : 'workspace-pane mobile-hidden'}>
              <EditorPane
                markdown={markdown}
                onChangeMarkdown={setMarkdown}
                onCopyMarkdown={copyMarkdown}
                onCopyPlainText={copyPlainText}
                onSaveMarkdownFile={saveMarkdownFile}
                onSavePlainTextFile={savePlainTextFile}
                onClearEditor={clearEditor}
                copyFeedback={copyFeedback}
              />
            </div>

            <div
              role="separator"
              aria-orientation="vertical"
              aria-label="Resize editor and preview"
              aria-valuemin={EDITOR_MIN_PERCENT}
              aria-valuemax={EDITOR_MAX_PERCENT}
              aria-valuenow={Math.round(editorPercent)}
              tabIndex={0}
              className="splitter splitter-vertical"
              onPointerDown={beginVerticalDrag}
              onKeyDown={handleVerticalSplitterKeyDown}
              onDoubleClick={resetVerticalSplit}
            />

            <div className={mobileView === 'preview' ? 'workspace-pane' : 'workspace-pane mobile-hidden'}>
              <PreviewPane markdown={markdown} previewRef={previewRef} />
            </div>
          </main>
        </section>
      </div>
    </div>
  );
}
