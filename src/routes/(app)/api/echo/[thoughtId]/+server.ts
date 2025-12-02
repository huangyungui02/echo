import { deleteEcho } from '$lib/server/db/echoes';
import { createEchoService } from '$lib/server/services/echoes';
import { getEchoesByThoughtIdService } from '$lib/server/services/echoes';
import type { RequestHandler } from './$types';
import { json } from '@sveltejs/kit';

export const POST: RequestHandler = async ({ request, locals: { user }, params }) => {
  try {
    const { content }: { content: string } = await request.json();
    const res = await createEchoService(user!.id, params.thoughtId, content);
    return json({ data: res });
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred';
    return json(
      { error: { message: errorMessage, code: 'INTERNAL_SERVER_ERROR' } },
      { status: 500 }
    );
  }
};

export const GET: RequestHandler = async ({ params }) => {
  try {
    const echoes = await getEchoesByThoughtIdService(params.thoughtId);
    return json({ data: echoes });
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred';
    return json(
      { error: { message: errorMessage, code: 'INTERNAL_SERVER_ERROR' } },
      { status: 500 }
    );
  }
};

export const DELETE: RequestHandler = async ({ params }) => {
  try {
    await deleteEcho(params.thoughtId);
    return json({ data: null });
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred';
    return json(
      { error: { message: errorMessage, code: 'INTERNAL_SERVER_ERROR' } },
      { status: 500 }
    );
  }
};
