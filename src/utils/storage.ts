export const STORAGE_KEYS = {
  editorMarkdown: 'emdi.editor.markdown',
  selectedLessonId: 'emdi.selectedLessonId',
  topPanelPercent: 'emdi.layout.topPanelPercent',
  editorPercent: 'emdi.layout.editorPercent',
} as const;

export function loadFromStorage(key: string): string | null {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

export function saveToStorage(key: string, value: string): void {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    // Ignore storage failures for private mode/quota issues.
  }
}
