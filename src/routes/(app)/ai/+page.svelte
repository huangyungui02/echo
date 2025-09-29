<script lang="ts">
  import { ScrollArea } from '$lib/components/ui/scroll-area';
  import FragmentCard, { type ResonanceFragment } from './fragment-card.svelte';
  import MessageCard, { type Message } from './message-card.svelte';
  import Sender from './sender.svelte';
  import { messages2History } from './utils';

  let messages: Message[] = $state([
    {
      id: 'welcome',
      text: '欢迎来到星海。在这里，你可以与我分享你的内心世界，我会为你寻找共鸣的灵魂。请告诉我，今天你想聊什么？',
      role: 'system',
      timestamp: new Date()
    }
  ]);

  // 右侧聚合展示的碎片
  let fragments: ResonanceFragment[] = $state([]);
  // mock fragments:
  // let fragments: ResonanceFragment[] = $state([
  //   {
  //     id: '1',
  //     content: '有时候，孤独也是一种自由。',
  //     author: '小明',
  //     authorId: 'user1',
  //     authorAvatarUrl: '',
  //     resonanceScore: 92
  //   },
  //   {
  //     id: '2',
  //     content: '每当夜深人静时，我总会思考人生的意义。',
  //     author: '小红',
  //     authorId: 'user2',
  //     authorAvatarUrl: '',
  //     resonanceScore: 87
  //   },
  //   {
  //     id: '3',
  //     content: '和朋友的聊天让我感到温暖。',
  //     author: '小刚',
  //     authorId: 'user3',
  //     authorAvatarUrl: '',
  //     resonanceScore: 78
  //   }
  // ]);

  function upsertFragments(newOnes: ResonanceFragment[]) {
    fragments = [...newOnes, ...fragments];
  }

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
      const res = await fetch('/api/agent', {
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
              content: thought.content,
              author: thought.userName,
              authorId: thought.userId,
              authorAvatarUrl: thought.userAvatarUrl || '',
              resonanceScore: Math.round(thought.similarity * 100)
            }));
            upsertFragments(incoming);
          } else {
            messages[messages.length - 1].text += chunk;
          }
        }
      } finally {
        reader.releaseLock();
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

<div class="flex h-screen">
  <!-- 左侧：聊天区 -->
  <div class="flex min-w-0 flex-1 flex-col border-r">
    <div class="flex-1 overflow-hidden p-6">
      <ScrollArea class="h-full">
        <div class="flex flex-col gap-4 p-4">
          {#each messages as message (message.id)}
            <MessageCard {message} />
          {/each}
        </div>
      </ScrollArea>
    </div>
    <div class="sticky bottom-0 border-t bg-background p-6">
      <Sender onSend={handleSendMessage} />
    </div>
  </div>

  <!-- 右侧：碎片列表 -->
  <div class="w-[300px]">
    <div class="h-full p-4">
      <div class="mb-2 px-2 text-sm font-medium text-muted-foreground">相关碎片</div>
      <ScrollArea class="h-[calc(100vh-64px)]">
        <div class="space-y-3">
          {#if fragments.length === 0}
            <div class="text-xs text-muted-foreground">暂无碎片，发送消息以开始探索。</div>
          {:else}
            {#each fragments as fragment (fragment.id)}
              <FragmentCard {fragment} />
            {/each}
          {/if}
        </div>
      </ScrollArea>
    </div>
  </div>
</div>
