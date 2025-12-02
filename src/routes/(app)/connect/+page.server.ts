import type { PageServerLoad } from './$types';
import { getConversationListService } from '$lib/server/services/conversations';

export const load: PageServerLoad = async ({ locals: { user } }) => {
  const conversations = await getConversationListService(user!.id);
  return { conversations };
};
