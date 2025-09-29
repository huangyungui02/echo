import { db } from './index';
import { profiles } from './schema';
import { eq } from 'drizzle-orm';

export async function createProfile(userId: string, name: string) {
  return await db.insert(profiles).values({
    id: userId,
    name: name
  });
}

export async function updateProfile(userId: string, data: Partial<typeof profiles.$inferInsert>) {
  return await db.update(profiles).set(data).where(eq(profiles.id, userId)).returning();
}

export async function getProfile(userId: string) {
  const [row] = await db.select().from(profiles).where(eq(profiles.id, userId));
  return row;
}

export async function profileExists(userId: string) {
  const profile = await getProfile(userId);
  return profile !== null;
}

export async function addSoulValue(userId: string, value: number) {
  const profile = await getProfile(userId);
  if (!profile) throw new Error('Profile not found');

  const newSoulValue = profile.soulValue + value;
  await updateProfile(userId, { soulValue: newSoulValue });
  return newSoulValue;
}
