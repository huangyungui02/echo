import { db } from './index';
import { profiles, thoughts, resonances } from './schema';
import { createEmbedding } from '../ai/embeddings';
import { createSummary } from '../ai/summary';
import { sql, cosineDistance, gt, eq, and, desc, not } from 'drizzle-orm';

export async function postprocessThought(thoughtId: string) {
  const thoughtResult = await db.select().from(thoughts).where(eq(thoughts.id, thoughtId));
  const thought = thoughtResult[0];
  if (!thought) return;
  if (thought.title && thought.score && thought.tags && thought.embedding) {
    return;
  }
  if (!thought.embedding) {
    thought.embedding = await createEmbedding(thought.content);
  }
  const summary = await createSummary(thought.content);
  thought.title = summary.title;
  thought.score = summary.score;
  thought.tags = summary.tags;
  await db.update(thoughts).set(thought).where(eq(thoughts.id, thoughtId));
}

export async function getThoughtsByUserId(userId: string) {
  return await db
    .select({
      id: thoughts.id,
      content: thoughts.content,
      title: thoughts.title,
      tags: thoughts.tags,
      resonanceCount: thoughts.resonanceCount,
      echoCount: thoughts.echoCount,
      updatedAt: thoughts.updatedAt
    })
    .from(thoughts)
    .where(eq(thoughts.userId, userId));
}

export async function getThoughtsContentByUserId(userId: string) {
  return await db
    .select({ content: thoughts.content })
    .from(thoughts)
    .where(eq(thoughts.userId, userId));
}

export async function createThought(userId: string, content: string) {
  const res = await db.insert(thoughts).values({ userId, content }).returning();
  if (res[0]) {
    postprocessThought(res[0].id).catch((err) => {
      console.error('Error in postprocessThought:', err);
    });
  } else {
    console.error('No thought returned after insertion');
  }
}

export async function deleteThought(userId: string, thoughtId: string) {
  await db.delete(thoughts).where(and(eq(thoughts.id, thoughtId), eq(thoughts.userId, userId)));
}

export async function matchThoughts({
  query,
  userId,
  matchCount = 2,
  threadhold = 0
}: {
  query: string;
  userId: string;
  matchCount?: number;
  threadhold?: number;
}) {
  const queryEmbedding = await createEmbedding(query);
  const similarity = sql<number>`1 - (${cosineDistance(thoughts.embedding, queryEmbedding)})`;
  const results = await db
    .select({
      thoughtId: thoughts.id,
      title: thoughts.title,
      tags: thoughts.tags,
      content: thoughts.content,
      similarity,
      userId: profiles.id,
      userName: profiles.name,
      userAvatarUrl: profiles.avatarUrl,
      isResonated: sql<boolean>`EXISTS(
        SELECT 1 FROM ${resonances} WHERE ${resonances.thoughtId} = ${thoughts.id}
      )`.as('isResonated'),
      updatedAt: thoughts.updatedAt
    })
    .from(thoughts)
    .innerJoin(profiles, eq(thoughts.userId, profiles.id))
    .where(and(not(eq(thoughts.userId, userId)), gt(similarity, threadhold)))
    .orderBy(desc(similarity))
    .limit(matchCount);
  return results;
}
