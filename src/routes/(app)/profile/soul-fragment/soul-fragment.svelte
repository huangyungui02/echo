<script lang="ts">
  import * as Card from '$lib/components/ui/card';
  import { Badge } from '$lib/components/ui/badge';
  import { Ellipsis, Trash2, Sparkles, Disc2, Flower } from '@lucide/svelte';
  import * as DropdownMenu from '$lib/components/ui/dropdown-menu';
  import { deleteThought } from '$lib/api/thought';
  import type { ThoughtOfUser } from '$lib/types/common';
  import { Button } from '$lib/components/ui/button';
  import ThoughtDialog from './thought-dialog.svelte';
  let { thoughts }: { thoughts: ThoughtOfUser[] } = $props();

  async function handleDeleteThought(thoughtId: string) {
    const response = await deleteThought(thoughtId);
    if (response.success) {
      thoughts = thoughts.filter((thought) => thought.id !== thoughtId);
    } else {
      console.error('Failed to delete thought');
    }
  }
</script>

{#snippet option(thoughtId: string)}
  <DropdownMenu.Root>
    <DropdownMenu.Trigger>
      {#snippet child({ props })}
        <Button variant="ghost" size="icon" {...props}><Ellipsis class="h-5 w-5" /></Button>
      {/snippet}
    </DropdownMenu.Trigger>
    <DropdownMenu.Content>
      <DropdownMenu.Item onclick={() => handleDeleteThought(thoughtId)}>
        <Trash2 />
        删除碎片
      </DropdownMenu.Item>
    </DropdownMenu.Content>
  </DropdownMenu.Root>
{/snippet}

<div class="flex w-full flex-col items-center gap-6">
  {#each thoughts as thought (thought.id)}
    <Card.Root class="w-full">
      <Card.Header>
        <div class="flex w-full items-center justify-between">
          <span class="font-echo text-lg font-medium">{thought.title}</span>
          <div class="flex items-center gap-2">
            <span class="text-muted-foreground">{new Date(thought.updatedAt).toLocaleString()}</span
            >
            {@render option(thought.id)}
          </div>
        </div>
      </Card.Header>
      <Card.Content>
        <ThoughtDialog {thought}>
          <div class="line-clamp-5 text-left font-echo leading-relaxed">
            {thought.content}
          </div>
        </ThoughtDialog>
      </Card.Content>
      <Card.Footer>
        <div class="flex w-full items-center justify-between">
          <div class="flex items-center gap-2">
            {#each thought.tags || [] as tag}
              <Badge variant="secondary">{tag}</Badge>
            {/each}
          </div>
          <div class="flex items-center gap-4">
            <div class="flex items-center gap-2">
              <Flower class="h-5 w-5" />
              <span class="font-medium">{thought.blessingCount}</span>
            </div>
            <div class="flex items-center gap-2">
              <Sparkles class="h-5 w-5" />
              <span class="font-medium">{thought.resonanceCount}</span>
            </div>
            <div class="flex items-center gap-2">
              <Disc2 class="h-5 w-5" />
              <span class="font-medium">{thought.echoCount}</span>
            </div>
          </div>
        </div>
      </Card.Footer>
    </Card.Root>
  {/each}
</div>
