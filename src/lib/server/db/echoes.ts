import { db } from './index';
import { echoes } from './schema';
import { eq, desc, and } from 'drizzle-orm';

export async function createBlessing(userId: string, thoughtId: string) {
  await db.insert(echoes).values({ userId, thoughtId }).returning();
}

export async function deleteBlessing(userId: string, thoughtId: string) {
  await db.delete(echoes).where(and(eq(echoes.userId, userId), eq(echoes.thoughtId, thoughtId)));
}
export async function createResonance(userId: string, thoughtId: string) {
  await db
    .update(echoes)
    .set({ level: 2 })
    .where(and(eq(echoes.userId, userId), eq(echoes.thoughtId, thoughtId)));
}

export async function deleteResonance(userId: string, thoughtId: string) {
  await db
    .update(echoes)
    .set({ level: 1 })
    .where(and(eq(echoes.userId, userId), eq(echoes.thoughtId, thoughtId)));
}

export async function createEcho(userId: string, thoughtId: string, content: string) {
  const [res] = await db
    .update(echoes)
    .set({ level: 3, content: content })
    .where(and(eq(echoes.userId, userId), eq(echoes.thoughtId, thoughtId)))
    .returning({ id: echoes.id });
  return res;
}

export async function deleteEcho(thoughtId: string) {
  await db.update(echoes).set({ level: 2, content: null }).where(eq(echoes.thoughtId, thoughtId));
}

export async function getEchoesByThoughtId(thoughtId: string) {
  return await db.query.echoes.findMany({
    with: {
      user: {
        columns: { id: true, name: true, avatarUrl: true }
      }
    },
    where: and(eq(echoes.thoughtId, thoughtId), eq(echoes.level, 3)),
    columns: { id: true, content: true, updatedAt: true },
    orderBy: (echo) => [desc(echo.updatedAt)]
  });
}
