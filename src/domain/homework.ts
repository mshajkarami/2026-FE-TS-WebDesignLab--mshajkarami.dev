export type ViewportMode = 'desktop' | 'tablet' | 'mobile';

export type DifficultyLevel = 'easy' | 'medium' | 'challenge';

export interface HomeworkSubPage {
  readonly id: string;
  readonly title: string;
  readonly subtitle: string;
  readonly fileName: string;
  readonly badge: string;
}

export interface HomeworkSession {
  readonly id: string;
  readonly sessionNumber: string;
  readonly title: string;
  readonly englishTitle: string;
  readonly folderName: string;
  readonly score: string;
  readonly difficulty: DifficultyLevel;
  readonly summary: string;
  readonly highlights: readonly string[];
  readonly tags: readonly string[];
  readonly pages: readonly HomeworkSubPage[];
}

export const resolveHomeworkUrl = (folderName: string, fileName: string): string => {
  const base = import.meta.env.BASE_URL || './';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  return `${normalizedBase}homeworks/${folderName}/${fileName}`;
};
