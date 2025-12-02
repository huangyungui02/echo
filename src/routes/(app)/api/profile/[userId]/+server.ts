import type { RequestHandler } from './$types';
import { json } from '@sveltejs/kit';
import { getUserNameAndAvatar } from '$lib/server/db/profiles';

export const GET: RequestHandler = async ({ params }) => {
  try {
    const { userId } = params;
    if (!userId) {
      return json({ error: { message: 'Missing userId', code: 'BAD_REQUEST' } }, { status: 400 });
    }
    const result = await getUserNameAndAvatar(userId);
    if (!result) {
      return json({ error: { message: 'User not found', code: 'NOT_FOUND' } }, { status: 404 });
    }
    return json({ data: result });
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred';
    return json(
      { error: { message: errorMessage, code: 'INTERNAL_SERVER_ERROR' } },
      { status: 500 }
    );
  }
};
