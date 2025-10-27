<script lang="ts">
  import { Avatar, AvatarFallback, AvatarImage } from '$lib/components/ui/avatar';
  import type { Echo } from '$lib/types/common';
  import { Ellipsis, Trash2, Disc2 } from '@lucide/svelte';
  import { getEchoesByThoughtId } from '$lib/api/echo';
  import { isErrorResponse } from '$lib/types/api';
  import { onMount } from 'svelte';
  import * as DropdownMenu from '$lib/components/ui/dropdown-menu';

  let { thoughtId }: { thoughtId: string } = $props();

  let echoes = $state<Echo[]>([]);

  onMount(async () => {
    const res = await getEchoesByThoughtId(thoughtId);
    if (isErrorResponse(res)) {
      console.error('Error getting echoes:', res.error);
      return;
    }
    echoes = res.data;
  });

  async function handleDeleteEcho(echoId: string) {
    console.log('Delete echo', echoId);
    // const response = await deleteEcho(thoughtId);
    // if (isErrorResponse(response)) {
    //   console.error('Failed to delete echo', response.error);
    // } else {
    //   echoes = echoes.filter((echo) => echo.userId !== userState.id);
    // }
  }
</script>

{#snippet option(echoId: string)}
  <DropdownMenu.Root>
    <DropdownMenu.Trigger>
      {#snippet child({ props })}
        <Ellipsis class="h-5 w-5" {...props} />
      {/snippet}
    </DropdownMenu.Trigger>
    <DropdownMenu.Content>
      <DropdownMenu.Item onclick={() => handleDeleteEcho(echoId)}>
        <Trash2 />
        删除回响
      </DropdownMenu.Item>
    </DropdownMenu.Content>
  </DropdownMenu.Root>
{/snippet}

<div class="flex w-[275px] flex-col gap-6 overflow-y-auto">
  <div class="flex items-center justify-between">
    <div class="flex items-center gap-2">
      <Disc2 class="h-4 w-4" />
      <span class="font-medium">回响</span>
    </div>
  </div>
  {#if echoes.length > 0}
    <div class="flex flex-col gap-4 overflow-y-auto">
      {#each echoes as echo (echo.id)}
        <div class="flex w-full gap-2">
          <Avatar class="h-5 w-5">
            <AvatarImage src={echo.userAvatarUrl} alt={echo.userName} />
            <AvatarFallback>{echo.userName}</AvatarFallback>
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
                {@render option(echo.id)}
              </div>
            </div>
            <div class="font-echo text-sm leading-relaxed whitespace-pre-wrap">{echo.content}</div>
          </div>
        </div>
      {/each}
    </div>
  {:else}
    <div class="text-sm text-muted-foreground">暂无回响</div>
  {/if}
</div>
