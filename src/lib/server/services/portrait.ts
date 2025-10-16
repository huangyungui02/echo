import { createSoulPortrait } from '$lib/server/ai/portrait';
import { updateSoulPortrait } from '$lib/server/db/profiles';
import { getThoughtsContentByUserId } from '$lib/server/db/thoughts';

export async function updateSoulPortraitService(userId: string) {
  const thoughts = await getThoughtsContentByUserId(userId);
  if (thoughts.length === 0) {
    throw new Error('No thoughts found');
  }
  const prompt = thoughts.map((t, i) => `${i + 1}. ${t.content}`).join('\n');
  const { portrait, identity } = await createSoulPortrait(prompt);
  await updateSoulPortrait(userId, portrait, identity);
  return { portrait, identity };
}
