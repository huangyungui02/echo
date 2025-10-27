import type { Echo } from '$lib/types/common';
import { getEchoesByThoughtId } from '$lib/server/db/echoes';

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
