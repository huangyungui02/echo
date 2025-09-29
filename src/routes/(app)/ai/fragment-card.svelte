<script lang="ts">
  import { Avatar, AvatarFallback, AvatarImage } from '$lib/components/ui/avatar';
  import { Card, CardContent } from '$lib/components/ui/card';
  import { Badge } from '$lib/components/ui/badge';
  import * as Dialog from '$lib/components/ui/dialog';
  import { Button } from '$lib/components/ui/button';
  import { Textarea } from '$lib/components/ui/textarea';
  import { createResonance } from '$lib/api/resonance';
  import { createEcho, getEchoesByThoughtId } from '$lib/api/echo';
  import { onMount } from 'svelte';
  import type { Echo } from '$lib/api/types';

  export interface ResonanceFragment {
    id: string;
    content: string;
    author: string;
    authorId: string;
    authorAvatarUrl?: string;
    resonanceScore: number;
  }

  let { fragment }: { fragment: ResonanceFragment } = $props();

  let isOpen = $state(false);
  let isResonated = $state(false);
  let localResonanceScore = $state(fragment.resonanceScore);
  let echoes = $state<Echo[]>([]);
  let newEcho = $state('');

  function handleResonate() {
    if (!isResonated) {
      try {
        localResonanceScore = Math.min(100, localResonanceScore + 1);
        createResonance(fragment.id);
      } catch (error) {
        console.error('Error creating resonance:', error);
      }
      isResonated = true;
    }
  }

  async function addEcho() {
    const text = newEcho.trim();
    if (!text) return;
    const res = await createEcho(fragment.id, text);
    if (!res.success) {
      console.error('Error creating echo:', res.error);
      alert('发送回响失败，请稍后重试。');
      return;
    }
    echoes.push({
      id: Date.now().toString(),
      userId: '你',
      userName: '你',
      userAvatarUrl: null,
      content: text,
      createdAt: new Date()
    });
    newEcho = '';
  }

  async function getEchoes() {
    const res = await getEchoesByThoughtId(fragment.id);
    if (!res.success) {
      console.error('Error getting echoes:', res.error);
      return;
    }
    const data = res.data;
    echoes = [...data];
  }

  onMount(() => {
    getEchoes();
  });
</script>

<Dialog.Root bind:open={isOpen}>
  <Card class="cursor-pointer transition-colors hover:bg-accent/50" onclick={() => (isOpen = true)}>
    <CardContent>
      <div class="space-y-2">
        <div class="flex items-center justify-between">
          <div class="flex flex-1 items-center space-x-2">
            <Avatar class="h-6 w-6">
              <AvatarImage src={fragment.authorAvatarUrl} alt={fragment.author} />
              <AvatarFallback>{fragment.author[0]}</AvatarFallback>
            </Avatar>
            <span class="font-muted ml-2 line-clamp-1 min-w-0 text-sm">{fragment.author}</span>
          </div>
          <Badge variant="secondary" class="text-xs">
            共鸣度: {localResonanceScore}%
          </Badge>
        </div>
        <p class="line-clamp-3 text-sm text-muted-foreground">{fragment.content}</p>
      </div>
    </CardContent>
  </Card>

  <Dialog.Content class="sm:max-w-[620px]">
    <Dialog.Header>
      <Dialog.Title>来自 {fragment.author} 的片段</Dialog.Title>
      <Dialog.Description>详情与回响</Dialog.Description>
    </Dialog.Header>

    <div class="space-y-4">
      <div class="flex items-start justify-between gap-4">
        <div class="flex items-center space-x-3">
          <Avatar class="h-8 w-8">
            <AvatarImage src={fragment.authorAvatarUrl} alt={fragment.author} />
            <AvatarFallback>{fragment.author[0]}</AvatarFallback>
          </Avatar>
          <div class="text-sm">
            <div class="font-medium">{fragment.author}</div>
          </div>
        </div>
        <div class="flex items-center gap-2">
          <Badge variant="secondary" class="text-xs">共鸣度: {localResonanceScore}%</Badge>
          <Button
            size="sm"
            variant={isResonated ? 'secondary' : 'default'}
            onclick={handleResonate}
            disabled={isResonated}
          >
            {isResonated ? '已共鸣' : '共鸣'}
          </Button>
        </div>
      </div>

      <div class="rounded-md border p-4 text-sm text-muted-foreground">
        {fragment.content}
      </div>

      <div class="space-y-2">
        <div class="text-sm font-medium">写下你的回响</div>
        <Textarea bind:value={newEcho} placeholder="写点什么…" rows={3} />
        <div class="flex justify-end">
          <Button size="sm" onclick={addEcho}>发送回响</Button>
        </div>
      </div>

      <div class="space-y-3">
        <div class="text-sm font-medium">所有回响</div>
        {#if echoes.length === 0}
          <div class="text-xs text-muted-foreground">还没有回响，成为第一个吧。</div>
        {:else}
          <div class="space-y-3">
            {#each echoes as echo (echo.id)}
              <div class="flex items-start gap-3 rounded-md border p-3">
                <Avatar class="h-7 w-7">
                  <AvatarImage src={echo.userAvatarUrl} alt={echo.userName} />
                  <AvatarFallback>{echo.userName?.[0] ?? '?'}</AvatarFallback>
                </Avatar>
                <div class="min-w-0 flex-1">
                  <div class="flex items-center justify-between">
                    <div class="text-xs font-medium">{echo.userName}</div>
                    <div class="text-[10px] text-muted-foreground">
                      {echo.createdAt.toLocaleString?.() ?? ''}
                    </div>
                  </div>
                  <div class="mt-1 text-sm text-muted-foreground">{echo.content}</div>
                </div>
              </div>
            {/each}
          </div>
        {/if}
      </div>
    </div>
  </Dialog.Content>
</Dialog.Root>
