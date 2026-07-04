import { NextRequest, NextResponse } from 'next/server';
import { askClaude, type ChatMessage } from '@/lib/ai-helper';
import lawyersConfig from '@/config/vertical/lawyers';

interface ChatRequestBody {
  messages: ChatMessage[];
  locale?: string;
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as ChatRequestBody;

    if (!body.messages || !Array.isArray(body.messages)) {
      return NextResponse.json({ error: 'messages array is required' }, { status: 400 });
    }

    const result = await askClaude({
      messages: body.messages,
      systemPrompt: lawyersConfig.chatSystemPrompt,
    });

    return NextResponse.json(result);
  } catch (err) {
    console.error('Chat route error:', err);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
