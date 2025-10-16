import type { RequestHandler } from './$types';
import { json } from '@sveltejs/kit';
import { updateSoulPortraitService } from '$lib/server/services/portrait';

export const POST: RequestHandler = async ({ locals: { user } }) => {
  try {
    const { portrait, identity } = await updateSoulPortraitService(user!.id);
    return json({ success: true, data: { portrait, identity } });
  } catch (error) {
    return json({
      success: false,
      error: 'Failed to update soul portrait',
      message: error instanceof Error ? error.message : 'Unknown error occurred'
    });
  }
};
