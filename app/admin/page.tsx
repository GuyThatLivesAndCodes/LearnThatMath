'use client';

import { useState, useEffect } from 'react';
import { Course } from '@/lib/types';

export default function AdminPanel() {
  const [courses, setCourses] = useState<Course[]>([]);
  const [isAdding, setIsAdding] = useState(false);
  const [newCourse, setNewCourse] = useState<Partial<Course>>({
    id: '',
    title: '',
    description: '',
    topic: 'algebra',
    difficulty: 'beginner',
    enabled: true
  });

  useEffect(() => {
    loadCourses();
  }, []);

  const loadCourses = async () => {
    try {
      const response = await fetch('/data/courses.json');
      const data = await response.json();
      setCourses(data);
    } catch (error) {
      console.error('Error loading courses:', error);
    }
  };

  const handleAddCourse = () => {
    if (!newCourse.id || !newCourse.title || !newCourse.description) {
      alert('Please fill in all required fields');
      return;
    }

    const updatedCourses = [...courses, newCourse as Course];
    setCourses(updatedCourses);
    saveCourses(updatedCourses);
    setIsAdding(false);
    setNewCourse({
      id: '',
      title: '',
      description: '',
      topic: 'algebra',
      difficulty: 'beginner',
      enabled: true
    });
  };

  const handleToggleEnabled = (courseId: string) => {
    const updatedCourses = courses.map(course =>
      course.id === courseId ? { ...course, enabled: !course.enabled } : course
    );
    setCourses(updatedCourses);
    saveCourses(updatedCourses);
  };

  const handleDeleteCourse = (courseId: string) => {
    if (!confirm('Are you sure you want to delete this course?')) return;

    const updatedCourses = courses.filter(course => course.id !== courseId);
    setCourses(updatedCourses);
    saveCourses(updatedCourses);
  };

  const saveCourses = (coursesToSave: Course[]) => {
    console.log('Courses to save:', JSON.stringify(coursesToSave, null, 2));
    alert('Course changes saved! In a production environment, this would save to the server. For now, copy the console output to data/courses.json');
  };

  const generateCourseId = (title: string) => {
    return title.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-100 py-12 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="bg-white rounded-lg shadow-xl p-8 mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">Admin Panel</h1>
          <p className="text-gray-600 mb-6">Manage courses and settings</p>

          <div className="bg-blue-50 border-l-4 border-blue-400 p-4 mb-6">
            <h3 className="font-bold text-blue-800 mb-2">How to Add a Course:</h3>
            <ol className="text-sm text-blue-700 list-decimal ml-5 space-y-1">
              <li>Click "Add New Course" below</li>
              <li>Fill in the course details (ID will be auto-generated from title)</li>
              <li>Click "Save Course"</li>
              <li>Copy the JSON output from the browser console</li>
              <li>Paste it into <code className="bg-blue-100 px-1 rounded">data/courses.json</code></li>
              <li>Refresh the page to see your new course!</li>
            </ol>
          </div>

          <button
            onClick={() => setIsAdding(!isAdding)}
            className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 mb-6"
          >
            {isAdding ? 'Cancel' : 'Add New Course'}
          </button>

          {isAdding && (
            <div className="bg-gray-50 p-6 rounded-lg mb-8 border-2 border-blue-200">
              <h3 className="text-xl font-bold text-gray-800 mb-4">New Course</h3>

              <div className="grid gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Course Title *
                  </label>
                  <input
                    type="text"
                    value={newCourse.title}
                    onChange={(e) => {
                      const title = e.target.value;
                      setNewCourse({
                        ...newCourse,
                        title,
                        id: generateCourseId(title)
                      });
                    }}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 text-gray-800"
                    placeholder="e.g., Solving Quadratic Equations"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Course ID (auto-generated)
                  </label>
                  <input
                    type="text"
                    value={newCourse.id}
                    disabled
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-gray-100 text-gray-600"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Description *
                  </label>
                  <textarea
                    value={newCourse.description}
                    onChange={(e) => setNewCourse({ ...newCourse, description: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 text-gray-800"
                    rows={3}
                    placeholder="Brief description of what students will learn"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Topic
                    </label>
                    <select
                      value={newCourse.topic}
                      onChange={(e) => setNewCourse({ ...newCourse, topic: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 text-gray-800"
                    >
                      <option value="algebra">Algebra</option>
                      <option value="geometry">Geometry</option>
                      <option value="calculus">Calculus</option>
                      <option value="statistics">Statistics</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Difficulty
                    </label>
                    <select
                      value={newCourse.difficulty}
                      onChange={(e) => setNewCourse({ ...newCourse, difficulty: e.target.value as any })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 text-gray-800"
                    >
                      <option value="beginner">Beginner</option>
                      <option value="intermediate">Intermediate</option>
                      <option value="advanced">Advanced</option>
                    </select>
                  </div>
                </div>

                <button
                  onClick={handleAddCourse}
                  className="bg-green-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-700"
                >
                  Save Course
                </button>
              </div>
            </div>
          )}
        </div>

        <div className="bg-white rounded-lg shadow-xl p-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Existing Courses</h2>

          {courses.length === 0 ? (
            <p className="text-gray-600">No courses available. Add your first course above!</p>
          ) : (
            <div className="space-y-4">
              {courses.map((course) => (
                <div
                  key={course.id}
                  className={`border-2 rounded-lg p-4 ${course.enabled ? 'border-green-200 bg-green-50' : 'border-gray-200 bg-gray-50'}`}
                >
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-xl font-bold text-gray-800">{course.title}</h3>
                        <span className={`text-xs px-3 py-1 rounded-full font-semibold ${
                          course.difficulty === 'beginner' ? 'bg-green-100 text-green-800' :
                          course.difficulty === 'intermediate' ? 'bg-yellow-100 text-yellow-800' :
                          'bg-red-100 text-red-800'
                        }`}>
                          {course.difficulty}
                        </span>
                        <span className={`text-xs px-3 py-1 rounded-full font-semibold ${
                          course.enabled ? 'bg-green-100 text-green-800' : 'bg-gray-200 text-gray-600'
                        }`}>
                          {course.enabled ? 'Enabled' : 'Disabled'}
                        </span>
                      </div>
                      <p className="text-gray-600 mb-2">{course.description}</p>
                      <p className="text-sm text-gray-500">
                        ID: <code className="bg-gray-200 px-2 py-1 rounded">{course.id}</code> |
                        Topic: <span className="capitalize">{course.topic}</span>
                      </p>
                    </div>

                    <div className="flex gap-2 ml-4">
                      <button
                        onClick={() => handleToggleEnabled(course.id)}
                        className={`px-4 py-2 rounded-lg font-semibold text-sm ${
                          course.enabled
                            ? 'bg-yellow-100 text-yellow-700 hover:bg-yellow-200'
                            : 'bg-green-100 text-green-700 hover:bg-green-200'
                        }`}
                      >
                        {course.enabled ? 'Disable' : 'Enable'}
                      </button>
                      <button
                        onClick={() => handleDeleteCourse(course.id)}
                        className="px-4 py-2 bg-red-100 text-red-700 rounded-lg hover:bg-red-200 font-semibold text-sm"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="bg-yellow-50 border-l-4 border-yellow-400 p-6 rounded-lg mt-8">
          <h3 className="font-bold text-yellow-800 mb-2">Environment Setup</h3>
          <p className="text-sm text-yellow-700 mb-3">
            To enable AI features, create a <code className="bg-yellow-100 px-1 rounded">.env.local</code> file in the root directory:
          </p>
          <pre className="bg-yellow-100 p-3 rounded text-xs text-yellow-900 overflow-x-auto">
{`ANTHROPIC_API_KEY=your_api_key_here`}
          </pre>
          <p className="text-sm text-yellow-700 mt-3">
            Get your API key from <a href="https://console.anthropic.com/" target="_blank" className="underline font-semibold">console.anthropic.com</a>
          </p>
        </div>
      </div>
    </div>
  );
}
