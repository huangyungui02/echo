import { createResonance, deleteResonance } from '$lib/server/db/echoes';
import type { RequestHandler } from './$types';
import { json } from '@sveltejs/kit';

export const POST: RequestHandler = async ({ locals: { user }, params }) => {
  try {
    await createResonance(user!.id, params.thoughtId);
    return json({ data: null });
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred';
    return json(
      { error: { message: errorMessage, code: 'INTERNAL_SERVER_ERROR' } },
      { status: 500 }
    );
  }
};

export const DELETE: RequestHandler = async ({ locals: { user }, params }) => {
  try {
    await deleteResonance(user!.id, params.thoughtId);
    return json({ data: null });
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred';
    return json(
      { error: { message: errorMessage, code: 'INTERNAL_SERVER_ERROR' } },
      { status: 500 }
    );
  }
};
