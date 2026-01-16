'use client';

import { useState } from 'react';
import { Session, AIFeedback } from '@/lib/types';

interface AIChatProps {
  session: Session;
  showAfterQuestions?: number;
  currentQuestionCount: number;
}

export default function AIChat({ session, showAfterQuestions = 10, currentQuestionCount }: AIChatProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Array<{ role: 'user' | 'assistant'; content: string }>>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [sessionFeedback, setSessionFeedback] = useState<AIFeedback | null>(null);

  const shouldShowAI = currentQuestionCount >= showAfterQuestions;

  const getSessionFeedback = async () => {
    setIsLoading(true);
    try {
      const response = await fetch('/api/ai-feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ session })
      });

      const data = await response.json();
      setSessionFeedback(data.feedback);
      setMessages([{ role: 'assistant', content: data.feedback.summary }]);
    } catch (error) {
      console.error('Error getting AI feedback:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const sendMessage = async () => {
    if (!input.trim()) return;

    const userMessage = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
    setIsLoading(true);

    try {
      const response = await fetch('/api/ai-chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          session,
          message: userMessage,
          conversationHistory: messages
        })
      });

      const data = await response.json();
      setMessages(prev => [...prev, { role: 'assistant', content: data.response }]);
    } catch (error) {
      console.error('Error sending message:', error);
      setMessages(prev => [...prev, { role: 'assistant', content: 'Sorry, I encountered an error. Please try again.' }]);
    } finally {
      setIsLoading(false);
    }
  };

  if (!shouldShowAI) {
    return (
      <div className="fixed bottom-6 right-6 bg-blue-100 text-blue-800 px-4 py-3 rounded-lg shadow-lg">
        <p className="text-sm">AI assistant unlocks after {showAfterQuestions} questions!</p>
        <p className="text-xs mt-1">{showAfterQuestions - currentQuestionCount} more to go</p>
      </div>
    );
  }

  if (!isOpen) {
    return (
      <button
        onClick={() => {
          setIsOpen(true);
          if (messages.length === 0 && !sessionFeedback) {
            getSessionFeedback();
          }
        }}
        className="fixed bottom-6 right-6 bg-blue-600 text-white px-6 py-4 rounded-full shadow-lg hover:bg-blue-700 transition flex items-center gap-2"
      >
        <span className="text-2xl">🤖</span>
        <span className="font-semibold">AI Tutor</span>
      </button>
    );
  }

  return (
    <div className="fixed bottom-6 right-6 w-96 bg-white rounded-lg shadow-2xl border border-gray-200 flex flex-col" style={{ height: '500px' }}>
      <div className="bg-blue-600 text-white px-4 py-3 rounded-t-lg flex justify-between items-center">
        <div className="flex items-center gap-2">
          <span className="text-2xl">🤖</span>
          <h3 className="font-bold">AI Tutor</h3>
        </div>
        <button
          onClick={() => setIsOpen(false)}
          className="text-white hover:text-gray-200 text-xl font-bold"
        >
          ×
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((msg, index) => (
          <div
            key={index}
            className={`p-3 rounded-lg ${
              msg.role === 'user'
                ? 'bg-blue-100 text-blue-900 ml-8'
                : 'bg-gray-100 text-gray-900 mr-8'
            }`}
          >
            <p className="text-sm whitespace-pre-line">{msg.content}</p>
          </div>
        ))}

        {isLoading && (
          <div className="bg-gray-100 text-gray-900 mr-8 p-3 rounded-lg">
            <p className="text-sm italic">AI is thinking...</p>
          </div>
        )}

        {sessionFeedback && (
          <div className="bg-green-50 border border-green-200 p-3 rounded-lg">
            <p className="text-xs font-semibold text-green-800 mb-2">Session Insights:</p>
            {sessionFeedback.strengths.length > 0 && (
              <div className="mb-2">
                <p className="text-xs font-semibold text-green-700">Strengths:</p>
                <ul className="text-xs text-green-600 list-disc ml-4">
                  {sessionFeedback.strengths.map((s, i) => <li key={i}>{s}</li>)}
                </ul>
              </div>
            )}
            {sessionFeedback.improvements.length > 0 && (
              <div className="mb-2">
                <p className="text-xs font-semibold text-orange-700">Areas to improve:</p>
                <ul className="text-xs text-orange-600 list-disc ml-4">
                  {sessionFeedback.improvements.map((s, i) => <li key={i}>{s}</li>)}
                </ul>
              </div>
            )}
            {sessionFeedback.recommendedCourses.length > 0 && (
              <div>
                <p className="text-xs font-semibold text-blue-700">Try these courses:</p>
                <ul className="text-xs text-blue-600 list-disc ml-4">
                  {sessionFeedback.recommendedCourses.map((s, i) => <li key={i}>{s}</li>)}
                </ul>
              </div>
            )}
          </div>
        )}
      </div>

      <div className="border-t border-gray-200 p-3">
        <div className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
            placeholder="Ask me anything..."
            className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm text-gray-800"
          />
          <button
            onClick={sendMessage}
            disabled={!input.trim() || isLoading}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition text-sm font-semibold"
          >
            Send
          </button>
        </div>
        <p className="text-xs text-gray-500 mt-2 text-center">
          Ask about improvements, recommended courses, or any math questions!
        </p>
      </div>
    </div>
  );
}
