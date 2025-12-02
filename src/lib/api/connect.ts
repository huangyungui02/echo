import type { APIResponse } from '$lib/types/api';
import type { ConversationMessage } from '$lib/types/common';

export const getMessages = async (
  conversationId: string
): Promise<APIResponse<ConversationMessage[]>> => {
  const response = await fetch(`/api/connect/${conversationId}`);
  return response.json();
};

export const sendMessage = async (
  conversationId: string,
  text: string
): Promise<APIResponse<ConversationMessage>> => {
  const response = await fetch(`/api/connect/${conversationId}`, {
    method: 'POST',
    body: JSON.stringify({ text })
  });
  return response.json();
};
