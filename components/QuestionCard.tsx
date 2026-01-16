'use client';

import { useState, useEffect } from 'react';
import { Question } from '@/lib/types';
import ErrorGraph from './ErrorGraph';
import { AnswerValidator } from '@/lib/answerValidator';

interface QuestionCardProps {
  question: Question;
  questionNumber: number;
  onAnswerSubmit: (answer: string, isCorrect: boolean, timeSpent: number) => void;
}

export default function QuestionCard({ question, questionNumber, onAnswerSubmit }: QuestionCardProps) {
  const [userAnswer, setUserAnswer] = useState('');
  const [feedback, setFeedback] = useState<{ message: string; isCorrect: boolean; errorStep?: number } | null>(null);
  const [showHint, setShowHint] = useState(false);
  const [startTime] = useState(Date.now());
  const [showSteps, setShowSteps] = useState(false);
  const validator = new AnswerValidator();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const result = validator.validate(question, userAnswer);
    const timeSpent = Math.floor((Date.now() - startTime) / 1000);

    setFeedback({
      message: result.explanation || '',
      isCorrect: result.isCorrect,
      errorStep: result.errorStep
    });

    if (result.isCorrect) {
      setTimeout(() => {
        onAnswerSubmit(userAnswer, true, timeSpent);
        setUserAnswer('');
        setFeedback(null);
        setShowHint(false);
        setShowSteps(false);
      }, 2000);
    }
  };

  const handleTryAgain = () => {
    setUserAnswer('');
    setFeedback(null);
  };

  const handleSkip = () => {
    const timeSpent = Math.floor((Date.now() - startTime) / 1000);
    onAnswerSubmit('', false, timeSpent);
    setUserAnswer('');
    setFeedback(null);
    setShowHint(false);
    setShowSteps(false);
  };

  return (
    <div className="bg-white rounded-lg shadow-xl p-8 max-w-3xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800">Question {questionNumber}</h2>
        <div className="flex gap-2">
          <button
            onClick={() => setShowSteps(!showSteps)}
            className="px-3 py-1 text-sm bg-blue-100 text-blue-700 rounded hover:bg-blue-200"
          >
            {showSteps ? 'Hide' : 'Show'} Steps
          </button>
          <button
            onClick={() => setShowHint(!showHint)}
            className="px-3 py-1 text-sm bg-yellow-100 text-yellow-700 rounded hover:bg-yellow-200"
          >
            {showHint ? 'Hide' : 'Show'} Hint
          </button>
        </div>
      </div>

      <div className="mb-6 p-6 bg-gray-50 rounded-lg">
        <p className="text-lg font-mono text-gray-800 whitespace-pre-line">{question.problem}</p>
      </div>

      {showHint && (
        <div className="mb-6 p-4 bg-yellow-50 border-l-4 border-yellow-400 rounded">
          <p className="text-sm font-semibold text-yellow-800 mb-2">Hint:</p>
          <p className="text-sm text-yellow-700">{question.hints[0]}</p>
        </div>
      )}

      {showSteps && (
        <div className="mb-6 p-4 bg-blue-50 border-l-4 border-blue-400 rounded">
          <p className="text-sm font-semibold text-blue-800 mb-3">Solution Steps:</p>
          <ol className="space-y-2">
            {question.steps.map((step, index) => (
              <li key={index} className="text-sm text-blue-700">
                <span className="font-bold">Step {index + 1}:</span> {step.description}
                <p className="ml-4 font-mono text-xs mt-1">{step.equation}</p>
                <p className="ml-4 text-xs italic mt-1">{step.explanation}</p>
              </li>
            ))}
          </ol>
        </div>
      )}

      <form onSubmit={handleSubmit} className="mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Your Answer:
        </label>
        <input
          type="text"
          value={userAnswer}
          onChange={(e) => setUserAnswer(e.target.value)}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 font-mono text-gray-800"
          placeholder="Enter your answer (e.g., x = 5 or 3x + 2)"
          disabled={feedback?.isCorrect}
        />
        <div className="mt-4 flex gap-3">
          <button
            type="submit"
            disabled={!userAnswer || feedback?.isCorrect}
            className="flex-1 bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition"
          >
            Submit Answer
          </button>
          <button
            type="button"
            onClick={handleSkip}
            className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition"
          >
            Skip
          </button>
        </div>
      </form>

      {feedback && (
        <div className={`p-4 rounded-lg mb-6 ${feedback.isCorrect ? 'bg-green-50 border-l-4 border-green-400' : 'bg-red-50 border-l-4 border-red-400'}`}>
          <p className={`font-semibold mb-2 ${feedback.isCorrect ? 'text-green-800' : 'text-red-800'}`}>
            {feedback.isCorrect ? '✓ Correct!' : '✗ Incorrect'}
          </p>
          <p className={`text-sm ${feedback.isCorrect ? 'text-green-700' : 'text-red-700'}`}>
            {feedback.message}
          </p>
          {!feedback.isCorrect && (
            <button
              onClick={handleTryAgain}
              className="mt-3 px-4 py-2 bg-red-100 text-red-700 rounded hover:bg-red-200 text-sm font-semibold"
            >
              Try Again
            </button>
          )}
        </div>
      )}

      {feedback && !feedback.isCorrect && feedback.errorStep !== undefined && (
        <ErrorGraph data={validator.getErrorGraphData(question, feedback.errorStep)} />
      )}
    </div>
  );
}
