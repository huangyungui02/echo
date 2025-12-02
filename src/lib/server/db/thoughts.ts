import { db } from './index';
import { thoughts, echoes } from './schema';
import { createEmbedding } from '../ai/embeddings';
import { createSummary } from '../ai/summary';
import { sql, cosineDistance, gt, eq, and, desc } from 'drizzle-orm';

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
  if (summary.score >= 60) {
    thought.title = summary.title;
    thought.score = summary.score;
    thought.tags = summary.tags;
    await db.update(thoughts).set(thought).where(eq(thoughts.id, thoughtId));
  }
}

export async function getThoughtsBySoulerId(soulerId: string, userId: string) {
  return await db
    .select({
      id: thoughts.id,
      content: thoughts.content,
      title: thoughts.title,
      tags: thoughts.tags,
      updatedAt: thoughts.updatedAt,
      level: echoes.level
    })
    .from(thoughts)
    .leftJoin(echoes, and(eq(echoes.thoughtId, thoughts.id), eq(echoes.userId, userId)))
    .where(eq(thoughts.userId, soulerId))
    .orderBy(desc(thoughts.updatedAt));
}

export async function getThoughtsByUserId(userId: string) {
  return await db
    .select({
      id: thoughts.id,
      content: thoughts.content,
      title: thoughts.title,
      tags: thoughts.tags,
      updatedAt: thoughts.updatedAt,
      blessingCount: sql<number>`count(case when ${echoes.level} >= 1 then 1 end)`,
      resonanceCount: sql<number>`count(case when ${echoes.level} >= 2 then 1 end)`,
      echoCount: sql<number>`count(case when ${echoes.level} = 3 then 1 end)`
    })
    .from(thoughts)
    .leftJoin(echoes, eq(echoes.thoughtId, thoughts.id))
    .where(eq(thoughts.userId, userId))
    .groupBy(thoughts.id)
    .orderBy(desc(thoughts.updatedAt));
}

export async function getResonancesByUserId(userId: string) {
  return await db.query.echoes.findMany({
    with: {
      thought: {
        columns: { id: true, title: true, tags: true, content: true, updatedAt: true },
        with: {
          user: {
            columns: { id: true, name: true, avatarUrl: true }
          }
        }
      }
    },
    columns: {},
    where: and(eq(echoes.userId, userId), gt(echoes.level, 2)),
    orderBy: (echo) => [desc(echo.updatedAt)]
  });
}

export async function getSoulerThoughtById(userId: string, thoughtId: string) {
  const [thought] = await db
    .select({
      id: thoughts.id,
      content: thoughts.content,
      title: thoughts.title,
      tags: thoughts.tags,
      updatedAt: thoughts.updatedAt,
      echoLevel: echoes.level
    })
    .from(thoughts)
    .leftJoin(echoes, and(eq(echoes.thoughtId, thoughts.id), eq(echoes.userId, userId)))
    .where(eq(thoughts.id, thoughtId));
  return thought;
}

export async function getThoughtsContentByUserId(userId: string) {
  return await db
    .select({ content: thoughts.content })
    .from(thoughts)
    .where(eq(thoughts.userId, userId));
}

export async function createThought(userId: string, content: string) {
  const [res] = await db.insert(thoughts).values({ userId, content }).returning();
  if (res) {
    postprocessThought(res.id).catch((err) => {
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
      updatedAt: thoughts.updatedAt,
      echoLevel: echoes.level
    })
    .from(thoughts)
    .leftJoin(echoes, and(eq(echoes.thoughtId, thoughts.id), eq(echoes.userId, userId)))
    .where(gt(similarity, threadhold))
    .orderBy(desc(similarity))
    .limit(matchCount);
  return results;
}

export async function getUserIdByThoughtId(thoughtId: string): Promise<string> {
  const [thought] = await db
    .select({ userId: thoughts.userId })
    .from(thoughts)
    .where(eq(thoughts.id, thoughtId));
  return thought.userId;
}
