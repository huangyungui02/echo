<script lang="ts">
  import * as Card from '$lib/components/ui/card';
  import { Badge } from '$lib/components/ui/badge';
  import { Ellipsis, Trash2, Sparkles, Disc2 } from '@lucide/svelte';
  import * as DropdownMenu from '$lib/components/ui/dropdown-menu';
  import { deleteThought } from '$lib/api/thought';

  export interface SoulFragmentProps {
    id: string;
    content: string;
    title: string | null;
    tags: string[] | null;
    resonanceCount: number;
    echoCount: number;
    updatedAt: Date;
  }

  let { thoughts }: { thoughts: SoulFragmentProps[] } = $props();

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
        <Ellipsis class="h-5 w-5" {...props} />
      {/snippet}
    </DropdownMenu.Trigger>
    <DropdownMenu.Content>
      <DropdownMenu.Item onclick={() => handleDeleteThought(thoughtId)}>
        <Trash2 class="h-5 w-5" />
        删除碎片
      </DropdownMenu.Item>
    </DropdownMenu.Content>
  </DropdownMenu.Root>
{/snippet}

<div class="flex w-full flex-col items-center gap-6">
  {#each thoughts as thought}
    <Card.Root class="w-full">
      <Card.Header>
        <div class="flex w-full items-center justify-between">
          <span class="text-lg font-medium">{thought.title}</span>
          <div class="flex items-center gap-4">
            <span class="text-muted-foreground">{thought.updatedAt.toLocaleDateString()}</span>
            <!-- <Ellipsis class="h-5 w-5" /> -->
            {@render option(thought.id)}
          </div>
        </div>
      </Card.Header>
      <Card.Content>
        <span class="font-serif leading-relaxed">{thought.content}</span>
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
