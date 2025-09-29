import { db } from './index';
import { resonances } from './schema';
import { eq, desc, and } from 'drizzle-orm';

export async function createResonance(userId: string, thoughtId: string): Promise<void> {
  await db.insert(resonances).values({ userId, thoughtId });
}

export async function deleteResonance(userId: string, thoughtId: string): Promise<void> {
  await db
    .delete(resonances)
    .where(and(eq(resonances.userId, userId), eq(resonances.thoughtId, thoughtId)));
}

export async function getResonancesByUserId(userId: string) {
  return await db.query.resonances.findMany({
    with: {
      user: {
        columns: { id: true, name: true, avatarUrl: true }
      },
      thought: {
        columns: { id: true, title: true, content: true, tags: true, updatedAt: true }
      }
    },
    where: eq(resonances.userId, userId),
    columns: { id: true },
    orderBy: (resonance) => [desc(resonance.createdAt)]
  });
}
