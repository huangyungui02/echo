import type { Echo } from '$lib/types/common';
import { getEchoesByThoughtId, createEcho } from '$lib/server/db/echoes';
import { getUserIdByThoughtId } from '$lib/server/db/thoughts';
import { getOrCreateSingleConversationService, sendMessageService } from './conversations';

export async function createEchoService(
  userId: string,
  thoughtId: string,
  content: string
): Promise<void> {
  await createEcho(userId, thoughtId, content);
  const soulerId = await getUserIdByThoughtId(thoughtId);
  const conversationId = await getOrCreateSingleConversationService(userId, soulerId);
  await sendMessageService(conversationId, userId, content, { type: 'echo', thoughtId });
}

export async function getEchoesByThoughtIdService(thoughtId: string): Promise<Echo[]> {
  const echoes = await getEchoesByThoughtId(thoughtId);
  const data: Echo[] = echoes.map((echo) => ({
    id: echo.id,
    userId: echo.user.id,
    userName: echo.user.name,
    userAvatarUrl: echo.user.avatarUrl,
    content: echo.content!,
    updatedAt: echo.updatedAt.toISOString()
  }));
  return data;
}
