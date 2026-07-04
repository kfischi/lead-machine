import { NextRequest, NextResponse } from 'next/server';
import { sendLead, type LeadPayload } from '@/services/n8n';

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as LeadPayload;

    if (!body.name || !body.phone) {
      return NextResponse.json({ error: 'name and phone are required' }, { status: 400 });
    }

    const result = await sendLead({
      ...body,
      timestamp: new Date().toISOString(),
    });

    return NextResponse.json(result);
  } catch (err) {
    console.error('Lead route error:', err);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
