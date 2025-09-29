import type { PageServerLoad } from './$types';
import { getResonancesByUserId } from '$lib/server/db/resonances';

export const load: PageServerLoad = async ({ locals: { user } }) => {
  const resonances = await getResonancesByUserId(user!.id);
  const starTrails = resonances.map((resonance) => ({
    id: resonance.id,
    title: resonance.thought.title || resonance.thought.content.slice(0, 50) + '...',
    content: resonance.thought.content,
    thoughtId: resonance.thought.id,
    userName: resonance.user.name,
    userId: resonance.user.id,
    userAvatarUrl: resonance.user.avatarUrl || undefined,
    tags: resonance.thought.tags || undefined,
    timestamp: resonance.thought.updatedAt
  }));
  return { starTrails };
};
