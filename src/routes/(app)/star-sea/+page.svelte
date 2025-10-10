<script lang="ts">
  import { ScrollArea } from '$lib/components/ui/scroll-area';
  import FragmentCard, { type ResonanceFragment } from './fragment-card.svelte';
  import MessageCard, { type Message } from './message-card.svelte';
  import Sender from './sender.svelte';
  import { messages2History } from './utils';

  let messages: Message[] = $state([
    {
      id: 'welcome',
      text: '欢迎来到星海。在这里，你可以与我分享你的内心世界，我会为你寻找共鸣的灵魂。',
      role: 'system',
      timestamp: new Date()
    }
  ]);

  let streaming: boolean = $state(false);

  async function aiRespond() {
    const history = messages2History(messages);
    const newAIMessage: Message = {
      id: (Date.now() + 1).toString(),
      text: '',
      role: 'assistant',
      timestamp: new Date()
    };
    messages.push(newAIMessage);

    try {
      streaming = true;
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ data: history })
      });
      if (!res.ok) {
        throw new Error(`HTTP error! status: ${res.status}`);
      }
      if (!res.body) {
        throw new Error('Response body is null');
      }
      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      try {
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          const chunk = decoder.decode(value, { stream: true });
          if (chunk.startsWith('[Related Thoughts]:')) {
            const jsonStr = chunk.replace('[Related Thoughts]:', '').trim();
            const relatedThoughts = JSON.parse(jsonStr);
            const incoming: ResonanceFragment[] = relatedThoughts.map((thought: any) => ({
              id: thought.thoughtId,
              title: thought.title,
              tags: thought.tags,
              content: thought.content,
              author: thought.userName,
              authorId: thought.userId,
              authorAvatarUrl: thought.userAvatarUrl || '',
              resonanceScore: Math.round(thought.similarity * 100),
              isResonated: thought.isResonated,
              updatedAt: thought.updatedAt
            }));
            // 将碎片作为一条特殊的 assistant 消息插入
            messages.push({
              id: (Date.now() + 2).toString(),
              text: '',
              role: 'assistant',
              timestamp: new Date(),
              fragments: incoming
            });
          } else {
            messages[messages.length - 1].text += chunk;
          }
        }
      } finally {
        reader.releaseLock();
        streaming = false;
      }
    } catch (error) {
      console.error('AI 回复错误:', error);
      messages[messages.length - 1].text = '抱歉，AI 回复出现了问题，请稍后重试。';
    }
  }

  async function handleSendMessage(inputValue: string) {
    const newUserMessage: Message = {
      id: Date.now().toString(),
      text: inputValue,
      role: 'user',
      timestamp: new Date()
    };
    messages.push(newUserMessage);
    await aiRespond();
  }
</script>

<div class="flex h-full flex-col gap-4">
  <div class="flex-1 overflow-hidden">
    <ScrollArea class="h-full">
      <div class="flex flex-col gap-4 p-4">
        {#each messages as message (message.id)}
          <MessageCard {message} />
        {/each}
      </div>
    </ScrollArea>
  </div>
  <div class="sticky bottom-0">
    <Sender onSend={handleSendMessage} />
  </div>
</div>
