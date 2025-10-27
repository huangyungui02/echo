<script lang="ts">
  import * as Card from '$lib/components/ui/card';
  import { Badge } from '$lib/components/ui/badge';
  import { Ellipsis, AlertTriangle } from '@lucide/svelte';
  import * as DropdownMenu from '$lib/components/ui/dropdown-menu';
  import ThoughtDialog from '$lib/components/thought-dialog';
  import type { ThoughtOfSouler } from '$lib/types/common';
  import { Eye } from '@lucide/svelte';
  import { Button } from '$lib/components/ui/button';

  let { thought }: { thought: ThoughtOfSouler } = $props();

  function handleReport(thoughtId: string) {
    console.log('举报', thoughtId);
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
      <DropdownMenu.Item onclick={() => handleReport(thoughtId)}>
        <AlertTriangle class="h-5 w-5" />
        举报
      </DropdownMenu.Item>
    </DropdownMenu.Content>
  </DropdownMenu.Root>
{/snippet}

<Card.Root class="w-full">
  <Card.Header>
    <div class="flex w-full items-center justify-between">
      <span class="font-echo text-lg font-medium">{thought.title}</span>
      <div class="flex items-center gap-4">
        <span class="text-muted-foreground">{new Date(thought.updatedAt).toLocaleString()}</span>
        {@render option(thought.id)}
      </div>
    </div>
  </Card.Header>
  <Card.Content>
    <span class="line-clamp-4 font-echo leading-relaxed">{thought.content}</span>
  </Card.Content>
  <Card.Footer>
    <div class="flex w-full flex-col gap-4 md:flex-row md:justify-between">
      <div class="flex flex-wrap items-center gap-2">
        {#each thought.tags || [] as tag}
          <Badge variant="secondary">{tag}</Badge>
        {/each}
      </div>
      <ThoughtDialog {thought}>
        <Button variant="outline"><Eye /> 翻阅</Button>
      </ThoughtDialog>
    </div>
  </Card.Footer>
</Card.Root>
