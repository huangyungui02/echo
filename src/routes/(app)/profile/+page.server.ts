import type { PageServerLoad } from './$types';
import { getProfile } from '$lib/server/db/profiles';
import { getThoughtsByUserIdService } from '$lib/server/services/thoughts';
import { getResonancesByUserIdService } from '$lib/server/services/thoughts';
import type { Actions } from '@sveltejs/kit';
import { fail } from '@sveltejs/kit';
import { updateSoulPortraitService } from '$lib/server/services/portrait';

export const load: PageServerLoad = async ({ locals: { user } }) => {
  const profile = await getProfile(user!.id);
  const thoughts = await getThoughtsByUserIdService(user!.id);
  const resonances = await getResonancesByUserIdService(user!.id);
  return { profile, thoughts, resonances };
};

export const actions = {
  updateSoulPortrait: async (event) => {
    try {
      const { portrait, identity } = await updateSoulPortraitService(event.locals.user!.id);
      return { portrait, identity };
    } catch (error) {
      return fail(500, {
        error: 'Failed to update soul portrait',
        message: error instanceof Error ? error.message : 'Unknown error occurred'
      });
    }
  }
} satisfies Actions;
