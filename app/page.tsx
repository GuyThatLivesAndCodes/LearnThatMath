import Link from 'next/link';
import courses from '@/data/courses.json';

export default function Home() {
  const enabledCourses = courses.filter(course => course.enabled);

  const difficultyColors: Record<string, string> = {
    beginner: 'bg-green-100 text-green-800',
    intermediate: 'bg-yellow-100 text-yellow-800',
    advanced: 'bg-red-100 text-red-800'
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-800 mb-4">
            Welcome to LearnThatMath
          </h1>
          <p className="text-xl text-gray-600 mb-2">
            Master algebra with AI-powered personalized feedback
          </p>
          <p className="text-lg text-gray-500">
            100% free, no login required
          </p>
        </div>

        <div className="mb-12 bg-blue-600 text-white rounded-lg p-8 shadow-lg">
          <h2 className="text-2xl font-bold mb-4">How It Works</h2>
          <div className="grid md:grid-cols-4 gap-6">
            <div>
              <div className="text-4xl mb-2">📚</div>
              <h3 className="font-bold mb-2">1. Choose a Course</h3>
              <p className="text-sm text-blue-100">
                Select any algebra topic you want to practice
              </p>
            </div>
            <div>
              <div className="text-4xl mb-2">✍️</div>
              <h3 className="font-bold mb-2">2. Solve Problems</h3>
              <p className="text-sm text-blue-100">
                Work through procedurally generated questions
              </p>
            </div>
            <div>
              <div className="text-4xl mb-2">📊</div>
              <h3 className="font-bold mb-2">3. Get Instant Feedback</h3>
              <p className="text-sm text-blue-100">
                See exactly where you went wrong with visual graphs
              </p>
            </div>
            <div>
              <div className="text-4xl mb-2">🤖</div>
              <h3 className="font-bold mb-2">4. AI Tutor Help</h3>
              <p className="text-sm text-blue-100">
                After 10 questions, get personalized AI insights and guidance
              </p>
            </div>
          </div>
        </div>

        <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">
          Available Courses
        </h2>

        {enabledCourses.length === 0 ? (
          <div className="text-center bg-white rounded-lg shadow-lg p-12">
            <p className="text-xl text-gray-600 mb-4">
              No courses available yet.
            </p>
            <p className="text-gray-500">
              Check back soon or contact an administrator to add courses.
            </p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {enabledCourses.map((course) => (
              <Link
                key={course.id}
                href={`/course/${course.id}`}
                className="block bg-white rounded-lg shadow-lg hover:shadow-xl transition-shadow p-6 hover:scale-105 transform transition-transform"
              >
                <div className="flex justify-between items-start mb-3">
                  <h3 className="text-xl font-bold text-gray-800">
                    {course.title}
                  </h3>
                  <span className={`text-xs px-3 py-1 rounded-full font-semibold ${difficultyColors[course.difficulty]}`}>
                    {course.difficulty}
                  </span>
                </div>
                <p className="text-gray-600 mb-4">
                  {course.description}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-500 capitalize">
                    Topic: {course.topic}
                  </span>
                  <span className="text-blue-600 font-semibold hover:text-blue-700">
                    Start Learning →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        )}

        <div className="mt-12 bg-white rounded-lg shadow-lg p-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Features</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-bold text-lg text-blue-600 mb-2">
                📈 Procedural Problem Generation
              </h3>
              <p className="text-gray-600">
                Every question is unique and dynamically generated, so you never run out of practice problems.
              </p>
            </div>
            <div>
              <h3 className="font-bold text-lg text-blue-600 mb-2">
                🎯 Step-by-Step Error Detection
              </h3>
              <p className="text-gray-600">
                Our system identifies exactly which step you got wrong and shows you visually where your solution diverged.
              </p>
            </div>
            <div>
              <h3 className="font-bold text-lg text-blue-600 mb-2">
                🤖 AI-Powered Tutor
              </h3>
              <p className="text-gray-600">
                After 10 questions, Claude AI analyzes your performance and provides personalized feedback and recommendations.
              </p>
            </div>
            <div>
              <h3 className="font-bold text-lg text-blue-600 mb-2">
                💬 Interactive AI Chat
              </h3>
              <p className="text-gray-600">
                Ask the AI tutor anything: "How can I improve?", "What course should I take next?", or any math questions you have.
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
