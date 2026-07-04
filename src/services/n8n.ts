export interface LeadPayload {
  name: string;
  phone: string;
  email?: string;
  subject?: string;
  message?: string;
  source?: string;
  locale?: string;
  timestamp?: string;
}

export interface ChatPayload {
  message: string;
  history: { role: string; content: string }[];
  locale?: string;
}

export interface N8nResponse {
  success: boolean;
  message?: string;
}

async function postToWebhook<T>(url: string, payload: T): Promise<N8nResponse> {
  const response = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    throw new Error(`n8n webhook error: ${response.status}`);
  }

  return (await response.json()) as N8nResponse;
}

export async function sendLead(payload: LeadPayload): Promise<N8nResponse> {
  const url = process.env.N8N_LEAD_WEBHOOK_URL;
  if (!url) throw new Error('N8N_LEAD_WEBHOOK_URL is not configured');
  return postToWebhook(url, { ...payload, source: payload.source ?? 'website' });
}

export async function sendChatMessage(payload: ChatPayload): Promise<N8nResponse> {
  const url = process.env.N8N_CHAT_WEBHOOK_URL;
  if (!url) throw new Error('N8N_CHAT_WEBHOOK_URL is not configured');
  return postToWebhook(url, payload);
}
