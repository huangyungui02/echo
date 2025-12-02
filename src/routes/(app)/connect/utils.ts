import type { RealtimeChannel } from '@supabase/supabase-js';
import type { SupabaseClient } from '@supabase/supabase-js';
import type { SubscriptionMessage } from '$lib/types/common';
import { userState } from '$lib/components/shared.svelte';

export function formatTime(time: string) {
  const date = new Date(time);
  const now = new Date();

  if (
    date.getFullYear() === now.getFullYear() &&
    date.getMonth() === now.getMonth() &&
    date.getDate() === now.getDate()
  ) {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }); // 例如 15:24
  }

  if (date.getFullYear() === now.getFullYear()) {
    return `${date.getMonth() + 1}-${date.getDate()}`;
  }

  return `${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()}`;
}

let messageSubscription: RealtimeChannel | null = null;

export async function subscribe(
  supabase: SupabaseClient,
  onMessage: (message: SubscriptionMessage) => void
) {
  if (messageSubscription) {
    await messageSubscription.unsubscribe();
  }
  messageSubscription = supabase
    .channel(`messages`)
    .on(
      'postgres_changes',
      {
        event: 'INSERT',
        schema: 'public',
        table: 'conversation_messages',
        filter: `receiver_id=eq.${userState.id}`
      },
      (payload) => {
        const newMessage = payload.new;
        console.log('newMessage', newMessage);
        const message: SubscriptionMessage = {
          id: newMessage.id,
          senderId: newMessage.sender_id,
          text: newMessage.text,
          receiverId: newMessage.receiver_id,
          conversationId: newMessage.conversation_id,
          metadata: newMessage.metadata,
          createdAt: newMessage.created_at
        };
        onMessage(message);
      }
    )
    .subscribe();
}
