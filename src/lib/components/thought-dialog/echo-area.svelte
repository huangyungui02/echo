<script lang="ts">
  import { Button } from '$lib/components/ui/button';
  import { Textarea } from '$lib/components/ui/textarea';
  import { Avatar, AvatarFallback, AvatarImage } from '$lib/components/ui/avatar';
  import type { Echo } from '$lib/types/common';
  import { Pencil, X, Check, Ellipsis, Trash2, Disc2 } from '@lucide/svelte';
  import { createEcho, getEchoesByThoughtId } from '$lib/api/echo';
  import { isErrorResponse } from '$lib/types/api';
  import { onMount } from 'svelte';
  import { toast } from 'svelte-sonner';
  import { deleteEcho } from '$lib/api/echo';
  import * as DropdownMenu from '$lib/components/ui/dropdown-menu';
  import { userState } from '$lib/components/shared.svelte';

  let { thoughtId }: { thoughtId: string } = $props();

  let echoes = $state<Echo[]>([]);
  let echoContent = $state('');
  let isEditingEcho = $state(false);

  onMount(async () => {
    const res = await getEchoesByThoughtId(thoughtId);
    if (isErrorResponse(res)) {
      console.error('Error getting echoes:', res.error);
      return;
    }
    echoes = res.data;
    const userEcho = echoes.find((echo) => echo.userId === userState.id);
    echoContent = userEcho ? userEcho.content : '';
  });

  async function addEcho() {
    const text = echoContent.trim();
    if (!text) return;
    const res = await createEcho(thoughtId, text);
    if (isErrorResponse(res)) {
      toast.error('发送失败，请稍后重试。');
      console.error('Error creating echo:', res.error);
    } else {
      echoes = echoes.filter((echo) => echo.userId !== userState.id);
      echoes = [
        {
          id: Date.now().toString(),
          userId: userState.id,
          userName: userState.name,
          userAvatarUrl: userState.avatarUrl,
          content: text,
          updatedAt: new Date().toLocaleString()
        },
        ...echoes
      ];
      isEditingEcho = false;
    }
  }

  async function handleDeleteEcho(thoughtId: string) {
    const response = await deleteEcho(thoughtId);
    if (isErrorResponse(response)) {
      console.error('Failed to delete echo', response.error);
    } else {
      echoes = echoes.filter((echo) => echo.userId !== userState.id);
      echoContent = '';
      isEditingEcho = false;
    }
  }

  async function handleReportEcho(echoId: string) {
    console.log(echoId);
  }
</script>

{#snippet option(userId: string, echoId: string)}
  <DropdownMenu.Root>
    <DropdownMenu.Trigger>
      {#snippet child({ props })}
        <Ellipsis class="h-5 w-5" {...props} />
      {/snippet}
    </DropdownMenu.Trigger>
    <DropdownMenu.Content>
      {#if userId === userState.id}
        <DropdownMenu.Item onclick={() => handleDeleteEcho(thoughtId)}>
          <Trash2 class="h-5 w-5" />
          删除回响
        </DropdownMenu.Item>
      {:else}
        <DropdownMenu.Item onclick={() => handleReportEcho(echoId)}>
          <Trash2 class="h-5 w-5" />
          举报回响
        </DropdownMenu.Item>
      {/if}
    </DropdownMenu.Content>
  </DropdownMenu.Root>
{/snippet}

<div class="flex w-[275px] flex-col gap-6 overflow-y-auto">
  <div class="flex items-center justify-between">
    <div class="flex items-center gap-2">
      <Disc2 class="h-4 w-4" />
      <span class="font-medium">回响</span>
    </div>
    <div class="flex items-center gap-2">
      {#if !isEditingEcho}
        <Button variant="outline" onclick={() => (isEditingEcho = true)} class="group">
          <Pencil class="h-4 w-4" />
          <span class="hidden group-hover:block">{echoContent ? '修改' : '写下回响'}</span>
        </Button>
      {/if}
    </div>
  </div>
  {#if isEditingEcho}
    <div class="flex flex-col items-end gap-2 overflow-y-auto">
      <Textarea bind:value={echoContent} class="overflow-y-auto font-echo" />
      <div class="flex gap-2">
        <Button variant="ghost" size="icon" onclick={() => (isEditingEcho = false)}><X /></Button>
        <Button variant="ghost" size="icon" onclick={addEcho}><Check /></Button>
      </div>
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
              <div class="flex items-center gap-2">
                <span class="text-xs text-muted-foreground"
                  >{new Date(echo.updatedAt).toLocaleString()}</span
                >
                {@render option(echo.userId, echo.id)}
              </div>
            </div>
            <span class="font-echo text-sm leading-relaxed whitespace-pre-wrap">{echo.content}</span
            >
          </div>
        </div>
      {/each}
    </div>
  {:else}
    <div class="text-sm text-muted-foreground">暂无回响</div>
  {/if}
</div>
