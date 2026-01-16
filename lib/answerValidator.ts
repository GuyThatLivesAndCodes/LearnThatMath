import { Question, Step } from './types';

export interface ValidationResult {
  isCorrect: boolean;
  errorStep?: number;
  errorMessage?: string;
  explanation?: string;
}

export class AnswerValidator {
  validate(question: Question, userAnswer: string): ValidationResult {
    const normalizedCorrect = this.normalize(question.answer);
    const normalizedUser = this.normalize(userAnswer);

    if (normalizedCorrect === normalizedUser) {
      return {
        isCorrect: true,
        explanation: 'Perfect! Your answer is correct.'
      };
    }

    const errorAnalysis = this.analyzeError(question, userAnswer);
    return errorAnalysis;
  }

  private normalize(answer: string): string {
    return answer
      .toLowerCase()
      .replace(/\s+/g, '')
      .replace(/\*/g, '')
      .replace(/\^/g, '')
      .replace(/(\d)x/g, '$1*x')
      .replace(/x=/g, 'x=')
      .replace(/y=/g, 'y=');
  }

  private analyzeError(question: Question, userAnswer: string): ValidationResult {
    const steps = question.steps;

    for (let i = 0; i < steps.length; i++) {
      const stepAnswer = this.normalize(steps[i].equation);
      const userNormalized = this.normalize(userAnswer);

      if (stepAnswer.includes(userNormalized) || userNormalized.includes(stepAnswer)) {
        return {
          isCorrect: false,
          errorStep: i,
          errorMessage: `You stopped at step ${i + 1}: ${steps[i].description}`,
          explanation: `Your answer matches an intermediate step. ${steps[i].explanation}. Continue to the final answer.`
        };
      }
    }

    const signError = this.checkSignError(question.answer, userAnswer);
    if (signError) {
      return {
        isCorrect: false,
        errorMessage: 'Sign error detected',
        explanation: 'Check your positive and negative signs. You may have made an error with addition or subtraction.'
      };
    }

    const coefficientError = this.checkCoefficientError(question.answer, userAnswer);
    if (coefficientError) {
      return {
        isCorrect: false,
        errorMessage: 'Coefficient error detected',
        explanation: 'Your coefficient is incorrect. Double-check your arithmetic when combining terms.'
      };
    }

    return {
      isCorrect: false,
      errorMessage: 'Incorrect answer',
      explanation: 'Your answer doesn\'t match the expected result. Review the problem steps and try again. Click "Show Hint" if you need help.'
    };
  }

  private checkSignError(correct: string, user: string): boolean {
    const correctWithFlippedSigns = correct.replace(/\+/g, 'TEMP').replace(/-/g, '+').replace(/TEMP/g, '-');
    return this.normalize(correctWithFlippedSigns) === this.normalize(user);
  }

  private checkCoefficientError(correct: string, user: string): boolean {
    const correctPattern = correct.match(/(\d+)x/);
    const userPattern = user.match(/(\d+)x/);

    if (correctPattern && userPattern) {
      return correctPattern[1] !== userPattern[1];
    }
    return false;
  }

  getErrorGraphData(question: Question, errorStep?: number) {
    const steps = question.steps;
    const data = steps.map((step, index) => ({
      step: index + 1,
      name: step.description,
      progress: errorStep !== undefined && index === errorStep ? 50 : (index < (errorStep || steps.length) ? 100 : 0),
      status: errorStep !== undefined && index === errorStep ? 'error' : (index < (errorStep || steps.length) ? 'complete' : 'incomplete')
    }));

    return data;
  }
}
