<script lang="ts">
  let { data } = $props();
  let { souler, thoughts } = data;
  import * as Avatar from '$lib/components/ui/avatar';
  import SoulFragment from './soul-fragment.svelte';
  import { Button } from '$lib/components/ui/button';
  import { UserPlus, Sparkles } from '@lucide/svelte';
  import * as Card from '$lib/components/ui/card';
</script>

{#snippet soulPortrait(soulIdentity: string, soulPortrait: string)}
  <Card.Root class="w-full">
    <Card.Content>
      <div class="flex flex-col items-center gap-4">
        <span class="text-center font-echo text-lg font-medium">{soulIdentity}</span>
        <div class="font-echo">{soulPortrait}</div>
      </div>
    </Card.Content>
  </Card.Root>
{/snippet}

<div class="flex flex-col items-center gap-6">
  <Avatar.Root class="h-20 w-20">
    <Avatar.Image src={souler.avatarUrl || ''} alt={souler.name || ''} />
    <Avatar.Fallback>{souler.name.charAt(0).toUpperCase()}</Avatar.Fallback>
  </Avatar.Root>
  <span class="text-md font-semibold">{souler.name}</span>
  <div class="my-2 flex items-center justify-center gap-10">
    <span class="flex flex-row items-center justify-center gap-2">
      <Sparkles class="h-5 w-5" />
      <span>{souler.soulValue}</span>
    </span>
    <Button>
      <UserPlus />
      连接
    </Button>
  </div>
  {#if souler.soulPortrait && souler.soulIdentity}
    {@render soulPortrait(souler.soulIdentity, souler.soulPortrait)}
  {/if}
  <span class="ml-2 text-lg font-medium">灵魂碎片 {thoughts.length}</span>
  {#each thoughts as thought (thought.id)}
    <SoulFragment {thought} />
  {/each}
</div>
