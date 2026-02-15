export interface Lesson {
  id: string;
  title: string;
  summary: string;
  syntax: string;
  exampleMarkdown: string;
  exercisePrompt: string;
  starterMarkdown: string;
}

export type MobileView = 'edit' | 'preview';

export type CopyType = 'markdown' | 'plain';
