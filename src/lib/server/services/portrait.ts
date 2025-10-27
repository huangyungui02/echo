import { createSoulPortrait } from '$lib/server/ai/portrait';
import { updateSoulPortrait } from '$lib/server/db/profiles';
import { getThoughtsContentByUserId } from '$lib/server/db/thoughts';
import { createEmbedding } from '$lib/server/ai/embeddings';
import { matchPortrait } from '$lib/server/db/profiles';
import type { Souler } from '$lib/types/common';

export async function updateSoulPortraitService(userId: string) {
  const thoughts = await getThoughtsContentByUserId(userId);
  if (thoughts.length === 0) {
    throw new Error('No thoughts found');
  }
  const prompt = thoughts.map((t, i) => `${i + 1}. ${t.content}`).join('\n');
  const { portrait, identity } = await createSoulPortrait(prompt);
  const embedding = await createEmbedding(portrait);
  await updateSoulPortrait(userId, portrait, identity, embedding);
  return { portrait, identity };
}

export async function matchPortraitService(
  userId: string,
  query: string,
  matchCount: number = 1
): Promise<Souler[]> {
  const queryEmbedding = await createEmbedding(query);
  const results = await matchPortrait({ queryEmbedding, userId, matchCount });
  return results;
}
