<script lang="ts">
  import * as Card from '$lib/components/ui/card';
  import type { ThoughtOfSouler } from '$lib/types/common';
  import { Puzzle } from '@lucide/svelte';
  import ThoughtDialog from '$lib/components/thought-dialog/thought-dialog.svelte';

  let { content }: { content: ThoughtOfSouler[] } = $props();
</script>

{#snippet resonanceCard({ thought }: { thought: ThoughtOfSouler })}
  <ThoughtDialog {thought}>
    <Card.Root class="cursor-pointer p-2 transition-colors hover:bg-accent/50">
      <Card.Content class="p-2">
        <div class="space-y-2">
          <div class="flex items-center justify-between">
            <span class="line-clamp-1 text-sm font-medium">{thought.title}</span>
          </div>
          <p class="line-clamp-3 text-sm text-muted-foreground">{thought.content}</p>
        </div>
      </Card.Content>
    </Card.Root>
  </ThoughtDialog>
{/snippet}

<div class="flex justify-center">
  <Card.Root>
    <Card.Header>
      <Card.Title class="flex items-center justify-center gap-2 text-center">
        <Puzzle class="h-5 w-5" />
        <span class="font-echo">共鸣碎片</span>
      </Card.Title>
    </Card.Header>
    <Card.Content class="grid grid-cols-1 gap-4 md:grid-cols-2">
      {#each content as thought (thought.id)}
        {@render resonanceCard({ thought })}
      {/each}
    </Card.Content>
  </Card.Root>
</div>
