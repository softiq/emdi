import type { Lesson } from '../types';

interface LessonListProps {
  lessons: Lesson[];
  selectedLessonId: string;
  onSelectLesson: (lessonId: string) => void;
}

export function LessonList({ lessons, selectedLessonId, onSelectLesson }: LessonListProps) {
  return (
    <nav className="lesson-list" aria-label="Markdown lessons">
      <h2 className="panel-title">Topics</h2>
      <ul>
        {lessons.map((lesson) => {
          const isActive = lesson.id === selectedLessonId;
          return (
            <li key={lesson.id}>
              <button
                type="button"
                className={isActive ? 'lesson-item is-active' : 'lesson-item'}
                onClick={() => onSelectLesson(lesson.id)}
                aria-current={isActive ? 'true' : undefined}
              >
                {lesson.title}
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
