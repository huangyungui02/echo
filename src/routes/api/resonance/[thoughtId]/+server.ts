import { createResonance, deleteResonance } from '$lib/server/db/resonances';
import type { RequestHandler } from './$types';
import { json } from '@sveltejs/kit';

export const POST: RequestHandler = async ({ locals: { user }, params }) => {
  await createResonance(user!.id, params.thoughtId);
  return json({ success: true });
};

export const DELETE: RequestHandler = async ({ locals: { user }, params }) => {
  await deleteResonance(user!.id, params.thoughtId);
  return json({ success: true });
};
