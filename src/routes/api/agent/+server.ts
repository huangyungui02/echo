import { chatWithAgent } from '$lib/server/ai/agent';
import type { RequestHandler } from './$types';
import { json } from '@sveltejs/kit';

export const POST: RequestHandler = async ({ request, locals: { user } }) => {
  try {
    const { data: messages } = await request.json();

    const stream = await chatWithAgent(messages, user!.id);

    return new Response(stream, {
      headers: {
        'Content-Type': 'text/plain; charset=utf-8'
      }
    });
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred';
    return json({ error: 'Failed to get AI response', details: errorMessage }, { status: 500 });
  }
};
