export interface Course {
  id: string;
  title: string;
  description: string;
  topic: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  enabled: boolean;
}

export interface Question {
  id: string;
  problem: string;
  answer: string;
  steps: Step[];
  hints: string[];
}

export interface Step {
  description: string;
  equation: string;
  explanation: string;
}

export interface UserAnswer {
  questionId: string;
  userAnswer: string;
  correctAnswer: string;
  isCorrect: boolean;
  timeSpent: number;
  attemptedSteps?: string[];
}

export interface Session {
  courseId: string;
  answers: UserAnswer[];
  startTime: number;
  currentQuestionIndex: number;
}

export interface AIFeedback {
  summary: string;
  strengths: string[];
  improvements: string[];
  recommendedCourses: string[];
}
