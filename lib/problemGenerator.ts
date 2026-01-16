import { Question, Step } from './types';

export class ProblemGenerator {
  private courseId: string;

  constructor(courseId: string) {
    this.courseId = courseId;
  }

  generateQuestion(difficulty: number = 1): Question {
    switch (this.courseId) {
      case 'simplifying-equations':
        return this.generateSimplifyingQuestion(difficulty);
      case 'solving-linear-equations':
        return this.generateLinearEquation(difficulty);
      case 'systems-of-equations':
        return this.generateSystemOfEquations(difficulty);
      case 'quadratic-equations':
        return this.generateQuadraticEquation(difficulty);
      default:
        return this.generateSimplifyingQuestion(difficulty);
    }
  }

  private generateSimplifyingQuestion(difficulty: number): Question {
    const a = Math.floor(Math.random() * 10) + 1;
    const b = Math.floor(Math.random() * 10) + 1;
    const c = Math.floor(Math.random() * 10) + 1;
    const d = Math.floor(Math.random() * 10) + 1;

    const problem = `${a}x + ${b} + ${c}x - ${d}`;
    const simplifiedCoeff = a + c;
    const simplifiedConst = b - d;
    const answer = simplifiedConst >= 0
      ? `${simplifiedCoeff}x + ${simplifiedConst}`
      : `${simplifiedCoeff}x - ${Math.abs(simplifiedConst)}`;

    const steps: Step[] = [
      {
        description: 'Group like terms',
        equation: `(${a}x + ${c}x) + (${b} - ${d})`,
        explanation: 'Combine terms with x and constant terms separately'
      },
      {
        description: 'Combine x terms',
        equation: `${simplifiedCoeff}x + (${b} - ${d})`,
        explanation: `Add the coefficients: ${a} + ${c} = ${simplifiedCoeff}`
      },
      {
        description: 'Simplify constants',
        equation: answer,
        explanation: `Calculate: ${b} - ${d} = ${simplifiedConst}`
      }
    ];

    return {
      id: `simplify-${Date.now()}-${Math.random()}`,
      problem,
      answer,
      steps,
      hints: [
        'Look for terms with the same variable',
        'Add or subtract coefficients of like terms',
        'Keep track of positive and negative signs'
      ]
    };
  }

  private generateLinearEquation(difficulty: number): Question {
    const solution = Math.floor(Math.random() * 20) - 10;
    const a = Math.floor(Math.random() * 5) + 2;
    const b = Math.floor(Math.random() * 10) + 1;
    const rightSide = a * solution + b;

    const problem = `${a}x + ${b} = ${rightSide}`;
    const answer = `x = ${solution}`;

    const steps: Step[] = [
      {
        description: 'Subtract ' + b + ' from both sides',
        equation: `${a}x = ${rightSide - b}`,
        explanation: `Isolate the term with x by subtracting ${b}`
      },
      {
        description: 'Divide both sides by ' + a,
        equation: answer,
        explanation: `Solve for x by dividing ${rightSide - b} by ${a}`
      }
    ];

    return {
      id: `linear-${Date.now()}-${Math.random()}`,
      problem,
      answer,
      steps,
      hints: [
        'Move constants to the right side',
        'Divide both sides by the coefficient of x',
        'Check your answer by substituting back'
      ]
    };
  }

  private generateSystemOfEquations(difficulty: number): Question {
    const x = Math.floor(Math.random() * 10) + 1;
    const y = Math.floor(Math.random() * 10) + 1;

    const a1 = Math.floor(Math.random() * 5) + 1;
    const b1 = Math.floor(Math.random() * 5) + 1;
    const c1 = a1 * x + b1 * y;

    const a2 = Math.floor(Math.random() * 5) + 1;
    const b2 = Math.floor(Math.random() * 5) + 1;
    const c2 = a2 * x + b2 * y;

    const problem = `${a1}x + ${b1}y = ${c1}\n${a2}x + ${b2}y = ${c2}`;
    const answer = `x = ${x}, y = ${y}`;

    const steps: Step[] = [
      {
        description: 'Multiply equations to eliminate a variable',
        equation: `Multiply equation 1 by ${a2}, equation 2 by ${a1}`,
        explanation: 'Prepare to eliminate x by making coefficients equal'
      },
      {
        description: 'Subtract equations',
        equation: `${a2 * b1 - a1 * b2}y = ${a2 * c1 - a1 * c2}`,
        explanation: 'Eliminate x to solve for y'
      },
      {
        description: 'Solve for y',
        equation: `y = ${y}`,
        explanation: `Divide to find y = ${y}`
      },
      {
        description: 'Substitute back',
        equation: answer,
        explanation: `Substitute y = ${y} into first equation to find x = ${x}`
      }
    ];

    return {
      id: `system-${Date.now()}-${Math.random()}`,
      problem,
      answer,
      steps,
      hints: [
        'Use elimination or substitution method',
        'Make coefficients of one variable equal',
        'Check solution in both original equations'
      ]
    };
  }

  private generateQuadraticEquation(difficulty: number): Question {
    const root1 = Math.floor(Math.random() * 10) - 5;
    const root2 = Math.floor(Math.random() * 10) - 5;

    const b = -(root1 + root2);
    const c = root1 * root2;

    const problem = `x² ${b >= 0 ? '+' : ''} ${b}x ${c >= 0 ? '+' : ''} ${c} = 0`;
    const answer = `x = ${root1}, x = ${root2}`;

    const discriminant = b * b - 4 * c;

    const steps: Step[] = [
      {
        description: 'Identify coefficients',
        equation: `a = 1, b = ${b}, c = ${c}`,
        explanation: 'Standard form: ax² + bx + c = 0'
      },
      {
        description: 'Calculate discriminant',
        equation: `Δ = b² - 4ac = ${discriminant}`,
        explanation: `${b}² - 4(1)(${c}) = ${discriminant}`
      },
      {
        description: 'Apply quadratic formula',
        equation: `x = (-b ± √Δ) / 2a`,
        explanation: 'Use the quadratic formula to find solutions'
      },
      {
        description: 'Calculate solutions',
        equation: answer,
        explanation: `x = ${root1} or x = ${root2}`
      }
    ];

    return {
      id: `quadratic-${Date.now()}-${Math.random()}`,
      problem,
      answer,
      steps,
      hints: [
        'Try factoring first if possible',
        'Use the quadratic formula: x = (-b ± √(b²-4ac)) / 2a',
        'Check both solutions in the original equation'
      ]
    };
  }
}
