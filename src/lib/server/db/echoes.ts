import { db } from './index';
import { echoes, thoughts } from './schema';
import { eq, desc, sql, and } from 'drizzle-orm';

export async function createEcho(userId: string, thoughtId: string, content: string) {
  const [row] = await db.insert(echoes).values({ userId, thoughtId, content }).returning();
  await db
    .update(thoughts)
    .set({ echoCount: sql`${thoughts.echoCount.name} + 1` })
    .where(eq(thoughts.id, thoughtId));
  return row;
}

export async function deleteEcho(userId: string, thoughtId: string) {
  await db.delete(echoes).where(and(eq(echoes.userId, userId), eq(echoes.thoughtId, thoughtId)));
  await db
    .update(thoughts)
    .set({ echoCount: sql`${thoughts.echoCount.name} - 1` })
    .where(eq(thoughts.id, thoughtId));
}

export async function getEchoesByThoughtId(thoughtId: string) {
  return await db.query.echoes.findMany({
    with: {
      user: {
        columns: { id: true, name: true, avatarUrl: true }
      }
    },
    where: eq(echoes.thoughtId, thoughtId),
    columns: { id: true, content: true, createdAt: true },
    orderBy: (echo) => [desc(echo.createdAt)]
  });
}
