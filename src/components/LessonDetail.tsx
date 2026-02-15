import type { Lesson } from '../types';

interface LessonDetailProps {
  lesson: Lesson;
  onLoadExample: () => void;
}

export function LessonDetail({ lesson, onLoadExample }: LessonDetailProps) {
  return (
    <section className="lesson-detail" aria-live="polite">
      <div className="lesson-header">
        <h2 className="panel-title">{lesson.title}</h2>
        <button type="button" className="primary-button" onClick={onLoadExample}>
          Load example
        </button>
      </div>

      <p className="lesson-summary">{lesson.summary}</p>

      <div className="lesson-block">
        <h3>Syntax</h3>
        <pre>
          <code>{lesson.syntax}</code>
        </pre>
      </div>

      <div className="lesson-block">
        <h3>Example</h3>
        <pre>
          <code>{lesson.exampleMarkdown}</code>
        </pre>
      </div>

      <div className="lesson-block">
        <h3>Try this</h3>
        <p>{lesson.exercisePrompt}</p>
      </div>
    </section>
  );
}
