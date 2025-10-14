import { createEcho, getEchoesByThoughtId } from '$lib/server/db/echoes';
import type { RequestHandler } from './$types';
import { json } from '@sveltejs/kit';
import type { Echo } from '$lib/types/common';

export const POST: RequestHandler = async ({ request, locals: { user }, params }) => {
  const { content }: { content: string } = await request.json();
  await createEcho(user!.id, params.thoughtId, content);
  return json({ success: true });
};

export const GET: RequestHandler = async ({ params }) => {
  const res = await getEchoesByThoughtId(params.thoughtId);
  const data: Echo[] = res.map((echo) => ({
    id: echo.id,
    content: echo.content,
    createdAt: echo.createdAt.toISOString(),
    userName: echo.user.name,
    userId: echo.user.id,
    userAvatarUrl: echo.user.avatarUrl
  }));
  return json({ success: true, data });
};
