import type { Lesson } from '../types';
import { LessonDetail } from './LessonDetail';
import { LessonList } from './LessonList';

interface TopLearningPanelProps {
  isOpen: boolean;
  lessons: Lesson[];
  selectedLessonId: string;
  onToggle: () => void;
  onSelectLesson: (lessonId: string) => void;
  onLoadExample: () => void;
}

export function TopLearningPanel({
  isOpen,
  lessons,
  selectedLessonId,
  onToggle,
  onSelectLesson,
  onLoadExample,
}: TopLearningPanelProps) {
  const selectedLesson = lessons.find((lesson) => lesson.id === selectedLessonId) ?? lessons[0]!;

  return (
    <section className="top-panel" aria-label="Markdown training panel">
      <div className="top-panel-header">
        <h1>EMDI</h1>
        <button type="button" className="ghost-button" onClick={onToggle}>
          {isOpen ? 'Hide lesson panel' : 'Show lesson panel'}
        </button>
      </div>

      {isOpen ? (
        <div className="top-panel-content">
          <LessonList
            lessons={lessons}
            selectedLessonId={selectedLesson.id}
            onSelectLesson={onSelectLesson}
          />
          <LessonDetail lesson={selectedLesson} onLoadExample={onLoadExample} />
        </div>
      ) : null}
    </section>
  );
}
