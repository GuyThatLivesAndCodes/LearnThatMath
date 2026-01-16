'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import QuestionCard from '@/components/QuestionCard';
import AIChat from '@/components/AIChat';
import { ProblemGenerator } from '@/lib/problemGenerator';
import { Question, Session, UserAnswer } from '@/lib/types';
import courses from '@/data/courses.json';

export default function CoursePage() {
  const params = useParams();
  const router = useRouter();
  const courseId = params.courseId as string;

  const [currentQuestion, setCurrentQuestion] = useState<Question | null>(null);
  const [questionNumber, setQuestionNumber] = useState(1);
  const [session, setSession] = useState<Session>({
    courseId,
    answers: [],
    startTime: Date.now(),
    currentQuestionIndex: 0
  });
  const [isComplete, setIsComplete] = useState(false);

  const course = courses.find(c => c.id === courseId);

  useEffect(() => {
    if (course) {
      generateNewQuestion();
    }
  }, []);

  const generateNewQuestion = () => {
    const generator = new ProblemGenerator(courseId);
    const difficulty = Math.min(5, Math.floor(questionNumber / 3) + 1);
    const question = generator.generateQuestion(difficulty);
    setCurrentQuestion(question);
  };

  const handleAnswerSubmit = (answer: string, isCorrect: boolean, timeSpent: number) => {
    if (!currentQuestion) return;

    const userAnswer: UserAnswer = {
      questionId: currentQuestion.id,
      userAnswer: answer,
      correctAnswer: currentQuestion.answer,
      isCorrect,
      timeSpent
    };

    setSession(prev => ({
      ...prev,
      answers: [...prev.answers, userAnswer],
      currentQuestionIndex: prev.currentQuestionIndex + 1
    }));

    setQuestionNumber(prev => prev + 1);
    generateNewQuestion();
  };

  const handleEndSession = () => {
    setIsComplete(true);
  };

  if (!course) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4">
        <div className="container mx-auto text-center">
          <h1 className="text-3xl font-bold text-gray-800 mb-4">Course Not Found</h1>
          <p className="text-gray-600 mb-6">The course you're looking for doesn't exist.</p>
          <button
            onClick={() => router.push('/')}
            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
          >
            Back to Courses
          </button>
        </div>
      </div>
    );
  }

  if (isComplete) {
    const correctCount = session.answers.filter(a => a.isCorrect).length;
    const totalCount = session.answers.length;
    const accuracy = totalCount > 0 ? (correctCount / totalCount * 100).toFixed(1) : 0;

    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4">
        <div className="container mx-auto max-w-2xl">
          <div className="bg-white rounded-lg shadow-xl p-8">
            <h1 className="text-3xl font-bold text-gray-800 mb-6 text-center">
              Session Complete!
            </h1>

            <div className="grid grid-cols-3 gap-4 mb-8">
              <div className="bg-blue-50 p-4 rounded-lg text-center">
                <p className="text-sm text-blue-600 font-semibold">Questions</p>
                <p className="text-3xl font-bold text-blue-800">{totalCount}</p>
              </div>
              <div className="bg-green-50 p-4 rounded-lg text-center">
                <p className="text-sm text-green-600 font-semibold">Correct</p>
                <p className="text-3xl font-bold text-green-800">{correctCount}</p>
              </div>
              <div className="bg-purple-50 p-4 rounded-lg text-center">
                <p className="text-sm text-purple-600 font-semibold">Accuracy</p>
                <p className="text-3xl font-bold text-purple-800">{accuracy}%</p>
              </div>
            </div>

            <div className="space-y-3">
              <button
                onClick={() => {
                  setSession({
                    courseId,
                    answers: [],
                    startTime: Date.now(),
                    currentQuestionIndex: 0
                  });
                  setQuestionNumber(1);
                  setIsComplete(false);
                  generateNewQuestion();
                }}
                className="w-full bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700"
              >
                Practice Again
              </button>
              <button
                onClick={() => router.push('/')}
                className="w-full border border-gray-300 text-gray-700 px-6 py-3 rounded-lg font-semibold hover:bg-gray-50"
              >
                Choose Another Course
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4">
      <div className="container mx-auto">
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">{course.title}</h1>
          <p className="text-gray-600">{course.description}</p>
          <div className="mt-4 flex justify-center gap-4 items-center">
            <span className="bg-white px-4 py-2 rounded-full text-sm font-semibold text-gray-700">
              Question {questionNumber}
            </span>
            <span className="bg-green-100 px-4 py-2 rounded-full text-sm font-semibold text-green-700">
              {session.answers.filter(a => a.isCorrect).length} Correct
            </span>
            <button
              onClick={handleEndSession}
              className="bg-red-100 px-4 py-2 rounded-full text-sm font-semibold text-red-700 hover:bg-red-200"
            >
              End Session
            </button>
          </div>
        </div>

        {currentQuestion && (
          <QuestionCard
            question={currentQuestion}
            questionNumber={questionNumber}
            onAnswerSubmit={handleAnswerSubmit}
          />
        )}

        <AIChat
          session={session}
          showAfterQuestions={10}
          currentQuestionCount={session.answers.length}
        />
      </div>
    </div>
  );
}
