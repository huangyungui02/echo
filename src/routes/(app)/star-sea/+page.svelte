<script lang="ts">
  import { ScrollArea } from '$lib/components/ui/scroll-area';
  import MessageCard from './components/message-card.svelte';
  import Sender from './components/sender.svelte';
  import { aiRespond } from '$lib/api/chat';
  import type { Message } from '$lib/types/common';
  import type { ChatHistory } from '$lib/types/common';

  let messages = $state<Message[]>([]);
  let streaming = $state(false);

  const messageToHistory = (messages: Message[]): ChatHistory[] => {
    return messages
      .filter((msg) => msg.type === 'UserInput' || msg.type === 'Text')
      .map((msg) => {
        if (msg.type === 'UserInput') {
          return {
            role: 'user',
            content: msg.content
          };
        } else {
          return {
            role: 'assistant',
            content: msg.content
          };
        }
      });
  };

  async function handleAiRespond() {
    streaming = true;
    const history = messageToHistory(messages);
    await aiRespond(
      history,
      (message) => {
        messages.push(message);
      },
      (error) => {
        messages.push({
          type: 'Text',
          content: error
        });
      }
    );
    streaming = false;
  }

  async function handleSendMessage(inputValue: string) {
    const newUserMessage: Message = {
      type: 'UserInput',
      content: inputValue
    };
    messages.push(newUserMessage);
    await handleAiRespond();
  }
</script>

<div class="flex h-full flex-col gap-4">
  <div class="flex-1 overflow-hidden">
    <ScrollArea class="h-full">
      <div class="flex flex-col gap-4">
        {#each messages as message, index (index)}
          <MessageCard {message} />
        {/each}
      </div>
    </ScrollArea>
  </div>
  <div class="sticky bottom-0">
    <Sender onSend={handleSendMessage} />
  </div>
</div>
