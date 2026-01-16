import { NextRequest, NextResponse } from 'next/server';
import Anthropic from '@anthropic-ai/sdk';
import { Session } from '@/lib/types';

export async function POST(req: NextRequest) {
  try {
    const {
      session,
      message,
      conversationHistory
    }: {
      session: Session;
      message: string;
      conversationHistory: Array<{ role: 'user' | 'assistant'; content: string }>;
    } = await req.json();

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

    const systemContext = `You are an AI math tutor helping a student learn ${session.courseId.replace(/-/g, ' ')}.

Current session stats:
- Questions attempted: ${totalCount}
- Correct: ${correctCount}
- Accuracy: ${accuracy.toFixed(1)}%

Recent problems and performance:
${session.answers.slice(-5).map((a, i) => `
${i + 1}. ${a.isCorrect ? '✓' : '✗'} (${a.timeSpent}s)
`).join('\n')}

Respond concisely (2-4 sentences) to the student's question. Be encouraging and provide actionable advice. If they ask for course recommendations, choose from: simplifying-equations, solving-linear-equations, systems-of-equations, quadratic-equations.`;

    const messages: Anthropic.MessageParam[] = [
      ...conversationHistory.map(msg => ({
        role: msg.role as 'user' | 'assistant',
        content: msg.content
      })),
      { role: 'user', content: message }
    ];

    const response = await client.messages.create({
      model: 'claude-3-5-sonnet-20241022',
      max_tokens: 512,
      system: systemContext,
      messages
    });

    const responseText = response.content[0].type === 'text' ? response.content[0].text : '';

    return NextResponse.json({ response: responseText });
  } catch (error) {
    console.error('Error in AI chat:', error);
    return NextResponse.json(
      { error: 'Failed to get AI response' },
      { status: 500 }
    );
  }
}
