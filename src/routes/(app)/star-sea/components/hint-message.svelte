<script lang="ts">
  import { Button } from '$lib/components/ui/button';
  import type { Hint } from '$lib/types/common';
  import { Puzzle, User, MousePointer2, Pencil } from '@lucide/svelte';
  import { handleUserInput } from '../utils';
  import WriteDialog from './write-dialog.svelte';

  let { content }: { content: Hint[] } = $props();
  let writeDialogOpen = $state(false);

  function handleWriteClick() {
    writeDialogOpen = true;
  }

  function handleWriteClose() {
    writeDialogOpen = false;
  }
</script>

<div class="flex gap-2">
  {#each content as hint (hint.type)}
    {#if hint.type === 'Resonance'}
      <Button onclick={() => handleUserInput('寻找共鸣碎片')} variant="outline">
        <Puzzle class="h-5 w-5" />
        寻找共鸣碎片
      </Button>
    {:else if hint.type === 'Souler'}
      <Button onclick={() => handleUserInput('寻找灵魂旅人')} variant="outline">
        <User class="h-5 w-5" />
        寻找灵魂旅人
      </Button>
    {:else if hint.type === 'Text'}
      <Button onclick={() => handleUserInput(hint.text!)} variant="outline">
        <MousePointer2 class="h-5 w-5" />
        {hint.text}
      </Button>
    {:else if hint.type === 'Write'}
      <Button onclick={handleWriteClick} variant="outline">
        <Pencil class="h-5 w-5" />
        写下你的想法
      </Button>
    {/if}
  {/each}
</div>

<!-- Write Dialog -->
<WriteDialog bind:open={writeDialogOpen} onClose={handleWriteClose} />
