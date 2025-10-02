import { deleteThought } from '$lib/server/db/thoughts';
import type { RequestHandler } from './$types';
import { json } from '@sveltejs/kit';

export const DELETE: RequestHandler = async ({ locals: { user }, params }) => {
  await deleteThought(user!.id, params.thoughtId);
  return json({ success: true });
};
