export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

export interface ChatRequest {
  messages: ChatMessage[];
  systemPrompt: string;
}

export interface ChatResponse {
  reply: string;
}

export async function askClaude(req: ChatRequest): Promise<ChatResponse> {
  const apiKey = process.env.CLAUDE_API_KEY;
  const model = process.env.CLAUDE_MODEL ?? 'claude-haiku-4-5-20251001';

  if (!apiKey) {
    throw new Error('CLAUDE_API_KEY is not set');
  }

  const response = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': apiKey,
      'anthropic-version': '2023-06-01',
    },
    body: JSON.stringify({
      model,
      max_tokens: 512,
      system: req.systemPrompt,
      messages: req.messages,
    }),
  });

  if (!response.ok) {
    throw new Error(`Claude API error: ${response.status}`);
  }

  const data = (await response.json()) as { content: { text: string }[] };
  return { reply: data.content[0]?.text ?? '' };
}
