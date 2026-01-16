import { NextRequest, NextResponse } from 'next/server';
import Anthropic from '@anthropic-ai/sdk';
import { Session, AIFeedback } from '@/lib/types';

export async function POST(req: NextRequest) {
  try {
    const { session }: { session: Session } = await req.json();

    const apiKey = process.env.ANTHROPIC_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: 'API key not configured. Please set ANTHROPIC_API_KEY in your environment variables.' },
        { status: 500 }
      );
    }

    const client = new Anthropic({ apiKey });

    const correctCount = session.answers.filter(a => a.isCorrect).length;
    const totalCount = session.answers.length;
    const accuracy = totalCount > 0 ? (correctCount / totalCount) * 100 : 0;
    const avgTime = totalCount > 0
      ? session.answers.reduce((sum, a) => sum + a.timeSpent, 0) / totalCount
      : 0;

    const sessionSummary = `
Course: ${session.courseId}
Questions attempted: ${totalCount}
Correct answers: ${correctCount}
Accuracy: ${accuracy.toFixed(1)}%
Average time per question: ${avgTime.toFixed(1)} seconds

Detailed results:
${session.answers.map((a, i) => `
Question ${i + 1}:
- User answer: ${a.userAnswer || 'Skipped'}
- Correct answer: ${a.correctAnswer}
- Result: ${a.isCorrect ? 'Correct' : 'Incorrect'}
- Time spent: ${a.timeSpent}s
`).join('\n')}
`;

    const prompt = `You are an AI math tutor analyzing a student's learning session. Provide a brief, encouraging 1-3 sentence summary of their performance and learning progress.

${sessionSummary}

Based on this session data, provide:
1. A brief 1-3 sentence encouraging summary
2. 1-3 specific strengths you noticed
3. 1-3 areas for improvement
4. 1-2 recommended courses to try next (choose from: simplifying-equations, solving-linear-equations, systems-of-equations, quadratic-equations)

Keep your response concise and actionable. Be encouraging but honest about areas needing work.`;

    const message = await client.messages.create({
      model: 'claude-3-5-sonnet-20241022',
      max_tokens: 1024,
      messages: [
        { role: 'user', content: prompt }
      ]
    });

    const responseText = message.content[0].type === 'text' ? message.content[0].text : '';

    const feedback: AIFeedback = parseAIResponse(responseText);

    return NextResponse.json({ feedback });
  } catch (error) {
    console.error('Error in AI feedback:', error);
    return NextResponse.json(
      { error: 'Failed to generate AI feedback' },
      { status: 500 }
    );
  }
}

function parseAIResponse(text: string): AIFeedback {
  const lines = text.split('\n').filter(line => line.trim());

  let summary = '';
  const strengths: string[] = [];
  const improvements: string[] = [];
  const recommendedCourses: string[] = [];

  let currentSection = '';

  for (const line of lines) {
    const lower = line.toLowerCase();

    if (lower.includes('summary') || lower.includes('performance')) {
      currentSection = 'summary';
      continue;
    } else if (lower.includes('strength')) {
      currentSection = 'strengths';
      continue;
    } else if (lower.includes('improvement') || lower.includes('areas')) {
      currentSection = 'improvements';
      continue;
    } else if (lower.includes('recommend') || lower.includes('course')) {
      currentSection = 'courses';
      continue;
    }

    const cleanLine = line.replace(/^[-*•]\s*/, '').replace(/^\d+\.\s*/, '').trim();
    if (!cleanLine) continue;

    if (currentSection === 'summary' && !summary) {
      summary = cleanLine;
    } else if (currentSection === 'strengths' && cleanLine.length > 5) {
      strengths.push(cleanLine);
    } else if (currentSection === 'improvements' && cleanLine.length > 5) {
      improvements.push(cleanLine);
    } else if (currentSection === 'courses' && cleanLine.length > 5) {
      recommendedCourses.push(cleanLine);
    } else if (!currentSection && !summary) {
      summary = cleanLine;
    }
  }

  if (!summary) {
    summary = 'Great job working through these problems! Keep practicing to build your skills.';
  }

  return {
    summary,
    strengths: strengths.slice(0, 3),
    improvements: improvements.slice(0, 3),
    recommendedCourses: recommendedCourses.slice(0, 2)
  };
}
