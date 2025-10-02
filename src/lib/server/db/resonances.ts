import { db } from './index';
import { resonances, thoughts } from './schema';
import { eq, desc, and, sql } from 'drizzle-orm';

export async function createResonance(userId: string, thoughtId: string) {
  await db.insert(resonances).values({ userId, thoughtId });
  await db
    .update(thoughts)
    .set({ resonanceCount: sql`${thoughts.resonanceCount.name} + 1` })
    .where(eq(thoughts.id, thoughtId));
}

export async function deleteResonance(userId: string, thoughtId: string) {
  await db
    .delete(resonances)
    .where(and(eq(resonances.userId, userId), eq(resonances.thoughtId, thoughtId)));
  await db
    .update(thoughts)
    .set({ resonanceCount: sql`${thoughts.resonanceCount.name} - 1` })
    .where(eq(thoughts.id, thoughtId));
}

export async function getResonancesByUserId(userId: string) {
  return await db.query.resonances.findMany({
    with: {
      thought: {
        columns: { id: true, title: true, content: true, tags: true, updatedAt: true },
        with: {
          user: {
            columns: { id: true, name: true, avatarUrl: true }
          }
        }
      }
    },
    where: eq(resonances.userId, userId),
    columns: { id: true },
    orderBy: (resonance) => [desc(resonance.createdAt)]
  });
}
