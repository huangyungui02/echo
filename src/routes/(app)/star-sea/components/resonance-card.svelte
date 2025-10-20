<script lang="ts">
  import { Avatar, AvatarFallback, AvatarImage } from '$lib/components/ui/avatar';
  import { Card, CardContent } from '$lib/components/ui/card';
  import { Badge } from '$lib/components/ui/badge';
  import * as Dialog from '$lib/components/ui/dialog';
  import { Button } from '$lib/components/ui/button';
  import { Textarea } from '$lib/components/ui/textarea';
  import { Separator } from '$lib/components/ui/separator';
  import { createResonance, deleteResonance } from '$lib/api/resonance';
  import { createEcho, getEchoesByThoughtId } from '$lib/api/echo';
  import { onMount } from 'svelte';
  import type { Echo } from '$lib/types/common';
  import { Sparkles, Star, Disc2, Pencil, X, Send } from '@lucide/svelte';
  import { userState } from '../../shared.svelte';
  import type { Resonance } from '$lib/types/common';

  let { resonance }: { resonance: Resonance } = $props();

  let isOpen = $state(false);
  let echoes = $state<Echo[]>([]);
  let newEcho = $state('');
  let isEditingEcho = $state(false);
  let isResonated = $state(resonance.isResonated);

  function handleResonate() {
    try {
      if (isResonated) {
        deleteResonance(resonance.id);
      } else {
        createResonance(resonance.id);
      }
      isResonated = !isResonated;
    } catch (error) {
      console.error('Error resonating:', error);
    }
  }

  function handleFollow() {
    console.log('follow');
  }

  async function addEcho() {
    const text = newEcho.trim();
    if (!text) return;
    const res = await createEcho(resonance.id, text);
    if (!res.success) {
      console.error('Error creating echo:', res.error);
      alert('发送回响失败，请稍后重试。');
      return;
    }
    echoes = [
      {
        id: Date.now().toString(),
        userId: userState.id,
        userName: userState.name,
        userAvatarUrl: userState.avatarUrl,
        content: text,
        createdAt: new Date().toLocaleString()
      },
      ...echoes
    ];
    newEcho = '';
    isEditingEcho = false;
  }

  onMount(async () => {
    const res = await getEchoesByThoughtId(resonance.id);
    if (!res.success) {
      console.error('Error getting echoes:', res.error);
      return;
    }
    const data = res.data;
    echoes = data;
  });
</script>

{#snippet thoughtDetailArea()}
  <div class="flex flex-1 flex-col gap-6">
    <div class="flex flex-col gap-4">
      <div class="flex items-center justify-between">
        <span class="font-echo text-lg font-medium">{resonance.title}</span>
        {#if isResonated}
          <Button variant="outline" onclick={handleResonate}>
            <Sparkles class="h-5 w-5" />
            已共鸣
          </Button>
        {:else}
          <Button variant="default" onclick={handleResonate}>
            <Sparkles class="h-5 w-5" />
            共鸣
          </Button>
        {/if}
      </div>
      <div class="flex items-center gap-2">
        {#each resonance.tags || [] as tag}
          <Badge variant="secondary">{tag}</Badge>
        {/each}
      </div>
    </div>
    <div class="overflow-y-auto font-echo leading-relaxed">{resonance.content}</div>
  </div>
{/snippet}

{#snippet echoArea()}
  <div class="flex w-[300px] flex-col gap-6">
    <div class="flex items-center justify-between">
      <div class="flex items-center gap-2">
        <Avatar class="h-5 w-5">
          <AvatarImage src={resonance.authorAvatarUrl} alt={resonance.author} />
          <AvatarFallback>{resonance.author[0]}</AvatarFallback>
        </Avatar>
        <span class="line-clamp-1 text-sm font-medium">{resonance.author}</span>
      </div>
      <Button variant="outline" class="group" onclick={handleFollow}>
        <Star />
        <span class="hidden group-hover:block">关注</span>
      </Button>
    </div>
    <div class="flex flex-col gap-6 overflow-y-auto">
      <div class="flex items-center justify-between">
        <div class="flex items-center gap-2">
          <Disc2 class="h-4 w-4" />
          <span class="font-medium">回响</span>
        </div>
        <div class="flex items-center gap-2">
          {#if isEditingEcho}
            <Button variant="outline" onclick={() => (isEditingEcho = false)}>
              <X class="h-4 w-4" />
              <span class="hidden">取消</span>
            </Button>
          {:else}
            <Button variant="outline" onclick={() => (isEditingEcho = true)} class="group">
              <Pencil class="h-4 w-4" />
              <span class="hidden group-hover:block">写下回响</span>
            </Button>
          {/if}
        </div>
      </div>
      {#if isEditingEcho}
        <div class="flex flex-col items-end gap-2 overflow-y-auto">
          <Textarea bind:value={newEcho} class="overflow-y-auto" />
          <Button variant="outline" onclick={addEcho}><Send /></Button>
        </div>
      {:else if echoes.length > 0}
        <div class="flex flex-col gap-4 overflow-y-auto">
          {#each echoes as echo (echo.id)}
            <div class="flex w-full gap-2">
              <Avatar class="h-5 w-5">
                <AvatarImage src={echo.userAvatarUrl} alt={echo.userName} />
                <AvatarFallback>{echo.userName?.[0] ?? '?'}</AvatarFallback>
              </Avatar>
              <div class="flex w-full flex-col">
                <div class="flex w-full items-center justify-between">
                  <span class="overflow-clip text-sm font-medium text-ellipsis whitespace-nowrap"
                    >{echo.userName}</span
                  >
                  <span class="text-xs text-muted-foreground"
                    >{new Date(echo.createdAt).toLocaleString()}</span
                  >
                </div>
                <span class="text-xs leading-relaxed">{echo.content}</span>
              </div>
            </div>
          {/each}
        </div>
      {:else}
        <div class="text-sm text-muted-foreground">暂无回响</div>
      {/if}
    </div>
  </div>
{/snippet}

{#snippet triggerCard()}
  <Card
    class="cursor-pointer p-2 transition-colors hover:bg-accent/50"
    onclick={() => (isOpen = true)}
  >
    <CardContent class="p-2">
      <div class="space-y-2">
        <div class="flex items-center justify-between">
          <span class="line-clamp-1 text-sm font-medium">{resonance.title}</span>
          <Badge variant="secondary" class="text-xs">
            共鸣度: {resonance.resonanceScore}%
          </Badge>
        </div>
        <p class="line-clamp-3 text-sm text-muted-foreground">{resonance.content}</p>
      </div>
    </CardContent>
  </Card>
{/snippet}

<Dialog.Root bind:open={isOpen}>
  {@render triggerCard()}

  <Dialog.Content class="h-[80vh] {isResonated ? 'sm:max-w-4xl' : 'sm:max-w-3xl'} p-10">
    <div class="flex gap-4 overflow-y-auto">
      {@render thoughtDetailArea()}
      {#if isResonated}
        <Separator orientation="vertical" />
        {@render echoArea()}
      {/if}
    </div>
  </Dialog.Content>
</Dialog.Root>
