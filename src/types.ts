export type ChapterStatus = 'completed' | 'in-progress' | 'upcoming' | 'locked';

export interface QuestionGrade {
  questionNumber: number;
  score: number; // percentage
  topic?: string;
}

export interface Preparation {
  title: string;
  metadata: string;
  status: 'completed' | 'not-started' | 'locked';
  score?: number;
  peerAverage?: number;
  questionGrades?: QuestionGrade[];
}

export interface BreakdownItem {
  id: string;
  title: string;
  type: 'lecture' | 'quiz' | 'exercise' | 'homework' | 'check';
  metadata?: string;
  totalGrade?: number; // percentage
  peerAverage?: number; // percentage
  questionGrades?: QuestionGrade[];
  preparations?: Preparation[];
}

export interface Recommendation {
  id: number;
  title: string;
  subtitle: string;
  icon: any;
  color: string;
  explanation?: string;
  type?: 'primary' | 'secondary' | 'action';
}
export interface UserSettings {
  comparePeers: boolean;
  targetGrade: string;
}

export interface ExerciseSession {
  id: number;
  title: string;
  status: 'completed' | 'not-started' | 'locked';
  score?: number;
  peerAverage?: number;
  metadata?: string;
  chapterTitle?: string;
  questionGrades?: QuestionGrade[];
  preparations?: Preparation[];
}

export interface Chapter {
  id: number;
  title: string;
  status: ChapterStatus;
  progress?: number;
  date?: string;
  description?: string;
  type?: string;
  breakdown?: BreakdownItem[];
}