import type { Message } from './message-card.svelte';

export const messages2History = (messages: Message[]) => {
  return messages.map((msg) => ({
    role: msg.role,
    content: msg.text
  }));
};
