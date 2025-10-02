import { createThought } from '$lib/server/db/thoughts';
import type { RequestHandler } from './$types';
import { json } from '@sveltejs/kit';

export const POST: RequestHandler = async ({ request, locals: { user } }) => {
  try {
    const { content }: { content: string } = await request.json();

    console.log('create thought:', content);

    await createThought(user!.id, content);

    return json({ success: true });
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred';
    return json({ error: 'Failed to create thought', details: errorMessage }, { status: 500 });
  }
};
