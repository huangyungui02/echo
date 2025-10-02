import type { PageServerLoad } from './$types';
import { getProfile } from '$lib/server/db/profiles';
import { getThoughtsByUserId } from '$lib/server/db/thoughts';
import { getResonancesByUserId } from '$lib/server/db/resonances';

export const load: PageServerLoad = async ({ locals: { user } }) => {
  const profile = await getProfile(user!.id);
  const thoughts = await getThoughtsByUserId(user!.id);
  const resonances_ = await getResonancesByUserId(user!.id);
  const resonances = resonances_.map((resonance) => ({
    id: resonance.id,
    title: resonance.thought.title || resonance.thought.content.slice(0, 50) + '...',
    content: resonance.thought.content,
    thoughtId: resonance.thought.id,
    userName: resonance.thought.user.name,
    userId: resonance.thought.user.id,
    userAvatarUrl: resonance.thought.user.avatarUrl || undefined,
    tags: resonance.thought.tags || undefined,
    timestamp: resonance.thought.updatedAt
  }));
  return { profile, thoughts, resonances };
};
