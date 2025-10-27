import type { ThoughtOfSouler, ThoughtOfUser, ThoughtOfResonance } from '$lib/types/common';
import {
  getThoughtsBySoulerId,
  getThoughtsByUserId,
  getResonancesByUserId,
  getSoulerThoughtById,
  matchThoughts
} from '$lib/server/db/thoughts';

export async function getThoughtsBySoulerIdService(
  soulerId: string,
  userId: string
): Promise<ThoughtOfSouler[]> {
  const thoughts = await getThoughtsBySoulerId(soulerId, userId);
  const data: ThoughtOfSouler[] = thoughts.map((thought) => ({
    id: thought.id,
    content: thought.content,
    title: thought.title,
    tags: thought.tags,
    echoLevel: thought.level || 0,
    updatedAt: thought.updatedAt.toISOString()
  }));
  return data;
}

export async function getThoughtsByUserIdService(userId: string): Promise<ThoughtOfUser[]> {
  const thoughts = await getThoughtsByUserId(userId);
  const data: ThoughtOfUser[] = thoughts.map((thought) => ({
    id: thought.id,
    content: thought.content,
    title: thought.title,
    tags: thought.tags,
    updatedAt: thought.updatedAt.toISOString(),
    blessingCount: thought.blessingCount,
    resonanceCount: thought.resonanceCount,
    echoCount: thought.echoCount
  }));
  return data;
}

export async function getResonancesByUserIdService(userId: string): Promise<ThoughtOfResonance[]> {
  const resonances = await getResonancesByUserId(userId);
  const data: ThoughtOfResonance[] = resonances.map((resonance) => ({
    id: resonance.thought.id,
    content: resonance.thought.content,
    title: resonance.thought.title,
    tags: resonance.thought.tags,
    updatedAt: resonance.thought.updatedAt.toISOString(),
    userId: resonance.thought.user.id,
    userName: resonance.thought.user.name,
    userAvatarUrl: resonance.thought.user.avatarUrl
  }));
  return data;
}

export async function getSoulerThoughtByIdService(
  userId: string,
  thoughtId: string
): Promise<ThoughtOfSouler> {
  const thought = await getSoulerThoughtById(userId, thoughtId);
  return {
    id: thought.id,
    content: thought.content,
    title: thought.title,
    tags: thought.tags,
    echoLevel: thought.echoLevel || 0,
    updatedAt: thought.updatedAt.toISOString()
  };
}

export async function matchThoughtsService(
  userId: string,
  query: string
): Promise<ThoughtOfSouler[]> {
  const thoughts = await matchThoughts({ query, userId });
  const data: ThoughtOfSouler[] = thoughts.map((thought) => ({
    id: thought.thoughtId,
    content: thought.content,
    title: thought.title,
    tags: thought.tags,
    echoLevel: thought.echoLevel || 0,
    updatedAt: thought.updatedAt.toISOString()
  }));
  return data;
}
