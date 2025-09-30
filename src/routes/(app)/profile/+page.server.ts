import type { PageServerLoad } from './$types';
import { getProfile } from '$lib/server/db/profiles';
import { getThoughtsByUserId } from '$lib/server/db/thoughts';

export const load: PageServerLoad = async ({ locals: { user } }) => {
  const profile = await getProfile(user!.id);
  const thoughts = await getThoughtsByUserId(user!.id);
  console.log(thoughts);
  return { profile, thoughts };
};
