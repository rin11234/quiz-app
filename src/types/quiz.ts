export interface Question {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation?: string;
}

export interface QuizState {
  currentQuestion: number;
  score: number;
  showScore: boolean;
  selectedAnswers: (number | null)[];
  timeRemaining?: number;
}

export interface QuizResult {
  score: number;
  totalQuestions: number;
  percentage: number;
  answers: (number | null)[];
}

