export interface Chapter {
  id: string;
  title: string;
  content: string;
  order: number;
}

export interface EbookProject {
  id: string;
  title: string;
  author: string;
  description: string;
  coverColor: string;
  chapters: Chapter[];
  createdAt: string;
  updatedAt: string;
}

export interface AIPromptType {
  type: 'generate' | 'improve' | 'continue' | 'summarize' | 'expand';
  context: string;
}
