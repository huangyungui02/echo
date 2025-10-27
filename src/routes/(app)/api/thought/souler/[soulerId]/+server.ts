import type { RequestHandler } from './$types';
import { json } from '@sveltejs/kit';
import { getThoughtsBySoulerIdService } from '$lib/server/services/thoughts';

export const GET: RequestHandler = async ({ params, locals: { user } }) => {
  try {
    const { soulerId } = params;
    if (!soulerId) {
      return json({ error: { message: 'Missing soulerId', code: 'BAD_REQUEST' } }, { status: 400 });
    }
    const thoughts = await getThoughtsBySoulerIdService(soulerId, user!.id);
    return json({ data: thoughts });
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred';
    return json(
      { error: { message: errorMessage, code: 'INTERNAL_SERVER_ERROR' } },
      { status: 500 }
    );
  }
};
