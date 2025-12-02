import { getMessagesService, sendMessageService } from '$lib/server/services/conversations';
import type { RequestHandler } from './$types';
import { json } from '@sveltejs/kit';

export const POST: RequestHandler = async ({ request, locals: { user }, params }) => {
  const { text }: { text: string } = await request.json();
  const conversationId = params.conversationId;
  const message = await sendMessageService(conversationId, user!.id, text);
  return json({ data: message });
};

export const GET: RequestHandler = async ({ params, locals: { user } }) => {
  const conversationId = params.conversationId;
  try {
    const messages = await getMessagesService(user!.id, conversationId);
    return json({ data: messages });
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred';
    return json(
      { error: { message: errorMessage, code: 'INTERNAL_SERVER_ERROR' } },
      { status: 500 }
    );
  }
};
