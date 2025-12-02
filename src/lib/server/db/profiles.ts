import { db } from './index';
import { follows, profiles } from './schema';
import { and, count, eq, sql, not, gt, desc, cosineDistance } from 'drizzle-orm';

export async function createProfile(userId: string, name: string) {
  return await db.insert(profiles).values({
    id: userId,
    name: name,
    avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=' + userId
  });
}

export async function profileExists(userId: string) {
  const [row] = await db.select().from(profiles).where(eq(profiles.id, userId));
  return row !== undefined;
}

export async function updateProfile(userId: string, data: Partial<typeof profiles.$inferInsert>) {
  return await db.update(profiles).set(data).where(eq(profiles.id, userId)).returning();
}

export async function updateSoulPortrait(
  userId: string,
  soulPortrait: string,
  soulIdentity: string,
  embedding: number[]
) {
  return await db
    .update(profiles)
    .set({ soulPortrait, soulIdentity, embedding })
    .where(eq(profiles.id, userId));
}

export async function matchPortrait({
  queryEmbedding,
  userId,
  matchCount = 1,
  threadhold = 0
}: {
  queryEmbedding: number[];
  userId: string;
  matchCount?: number;
  threadhold?: number;
}) {
  const similarity = sql<number>`1 - (${cosineDistance(profiles.embedding, queryEmbedding)})`;
  const results = await db
    .select({
      id: profiles.id,
      name: profiles.name,
      avatarUrl: profiles.avatarUrl,
      soulPortrait: profiles.soulPortrait,
      soulIdentity: profiles.soulIdentity,
      soulValue: profiles.soulValue
    })
    .from(profiles)
    .where(and(not(eq(profiles.id, userId)), gt(similarity, threadhold)))
    .orderBy(desc(similarity))
    .limit(matchCount);
  return results;
}

export async function getUserNameAndAvatar(userId: string) {
  const [row] = await db
    .select({ name: profiles.name, avatarUrl: profiles.avatarUrl })
    .from(profiles)
    .where(eq(profiles.id, userId));
  return row;
}

export async function getProfile(userId: string) {
  const [row] = await db
    .select({
      id: profiles.id,
      name: profiles.name,
      avatarUrl: profiles.avatarUrl,
      soulPortrait: profiles.soulPortrait,
      soulIdentity: profiles.soulIdentity,
      soulValue: profiles.soulValue,
      followersCount: profiles.followersCount,
      followingCount: profiles.followingCount
    })
    .from(profiles)
    .where(eq(profiles.id, userId));
  return row;
}

export async function getSouler(soulerId: string) {
  const [row] = await db
    .select({
      id: profiles.id,
      name: profiles.name,
      avatarUrl: profiles.avatarUrl,
      soulPortrait: profiles.soulPortrait,
      soulIdentity: profiles.soulIdentity,
      soulValue: profiles.soulValue
    })
    .from(profiles)
    .where(eq(profiles.id, soulerId));
  return row;
}

export async function addSoulValue(userId: string, value: number) {
  const profile = await getProfile(userId);
  if (!profile) throw new Error('Profile not found');

  const newSoulValue = profile.soulValue + value;
  await updateProfile(userId, { soulValue: newSoulValue });
  return newSoulValue;
}

export async function follow(followerId: string, followingId: string) {
  if (followerId === followingId) throw new Error('不能关注自己');

  const [{ value: exists }] = await db
    .select({ value: count() })
    .from(follows)
    .where(and(eq(follows.followerId, followerId), eq(follows.followingId, followingId)));

  if (exists > 0) return { ok: true, created: false } as const;

  await db.insert(follows).values({ followerId, followingId });
  await db
    .update(profiles)
    .set({ followersCount: sql`${profiles.followersCount.name} + 1` })
    .where(eq(profiles.id, followingId));
  return { ok: true, created: true } as const;
}

export async function unfollow(followerId: string, followingId: string) {
  await db
    .delete(follows)
    .where(and(eq(follows.followerId, followerId), eq(follows.followingId, followingId)));
  await db
    .update(profiles)
    .set({
      followersCount: sql`${profiles.followersCount.name} - 1`
    })
    .where(eq(profiles.id, followingId));
  return { ok: true } as const;
}

export async function listFollowing(userId: string) {
  const rows = await db
    .select({ id: profiles.id, name: profiles.name, avatarUrl: profiles.avatarUrl })
    .from(follows)
    .innerJoin(profiles, eq(follows.followingId, profiles.id))
    .where(eq(follows.followerId, userId));
  return rows;
}

export async function listFollowers(userId: string) {
  const rows = await db
    .select({ id: profiles.id, name: profiles.name, avatarUrl: profiles.avatarUrl })
    .from(follows)
    .innerJoin(profiles, eq(follows.followerId, profiles.id))
    .where(eq(follows.followingId, userId));
  return rows;
}
