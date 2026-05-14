export type Language = 'en' | 'tr';

export interface EmpathyLineOverride {
  line: number;
  tr: string;
  en: string;
}

/** W3Schools-style structured lesson body (optional; falls back to legacy fields). */
export type ArticleSection =
  | { type: 'h2'; id?: string; text: string }
  | { type: 'h3'; text: string }
  | { type: 'p'; text: string }
  | { type: 'list'; ordered?: boolean; items: string[] }
  | {
      type: 'recap';
      title: string;
      cards: { emoji: string; title: string; text: string }[];
    }
  | {
      type: 'codeBlock';
      title: string;
      lang: 'tsx' | 'jsx' | 'bash' | 'html' | 'css' | 'javascript';
      code: string;
      noteAfter?: string;
      /** Satır bazlı junior açıklaması (0 = ilk satır). */
      empathyOverrides?: EmpathyLineOverride[];
    }
  | { type: 'callout'; variant: 'info' | 'tip' | 'warn'; title: string; text: string }
  | { type: 'tryIt'; title: string; subtitle?: string; initialDocument: string }
  | { type: 'divider' }
  | {
      type: 'faq';
      items: { q: string; a: string }[];
    }
  | {
      type: 'realLife';
      emoji: string;
      concept: string;
      analogy: string;
    };

export interface LessonContent {
  title: string;
  description: string;
  content: string;
  codeExample: string;
  quiz: QuizQuestion[];
  /** Rich narrative + examples + live lab (preferred when set). */
  article?: ArticleSection[];
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  /** Üç kademeli ipuçları (doğrudan cevap vermeden). */
  hints?: { tr?: string[]; en?: string[] };
}

export interface Lesson {
  id: string;
  slug: string;
  en: LessonContent;
  tr: LessonContent;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
}

export interface UserProgress {
  completedLessons: string[];
  badges: string[];
  points: number;
}
