export type Difficulty = "easy" | "medium" | "hard";

export interface Question {
  id: string;
  category: string;
  difficulty: Difficulty;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation?: string;
}

export interface QuizSession {
  sessionId: string;
  startedAt: string;
  completedAt?: string;
  answers: Record<string, number>;
  score: number;
  streak: number;
}
