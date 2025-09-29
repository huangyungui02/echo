import { db } from './index';
import { echoes } from './schema';
import { eq, desc } from 'drizzle-orm';

export async function createEcho(userId: string, thoughtId: string, content: string) {
  const [row] = await db.insert(echoes).values({ userId, thoughtId, content }).returning();
  return row;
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
