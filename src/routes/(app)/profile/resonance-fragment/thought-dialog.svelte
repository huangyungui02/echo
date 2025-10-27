<script lang="ts">
  import * as Dialog from '$lib/components/ui/dialog';
  import { Separator } from '$lib/components/ui/separator';
  import { Badge } from '$lib/components/ui/badge';
  import EchoArea from './echo-area.svelte';
  import type { ThoughtOfResonance } from '$lib/types/common';

  let { thought, children }: { thought: ThoughtOfResonance; children: any } = $props();
  let isOpen = $state(false);
</script>

{#snippet thoughtDetailArea()}
  <div class="flex flex-1 flex-col gap-6 overflow-y-auto">
    <div class="flex flex-col gap-4">
      <span class="font-echo text-lg font-medium">{thought.title}</span>
      <div class="flex items-center gap-2">
        {#each thought.tags || [] as tag}
          <Badge variant="secondary">{tag}</Badge>
        {/each}
      </div>
    </div>
    <div class="overflow-y-auto font-echo leading-relaxed whitespace-pre-wrap">
      {thought.content}
    </div>
  </div>
{/snippet}

<Dialog.Root bind:open={isOpen}>
  <Dialog.Overlay class="backdrop-blur-lg" />
  <Dialog.Trigger>{@render children()}</Dialog.Trigger>
  <Dialog.Content class="h-[80vh] p-10 sm:max-w-4xl">
    <div class="flex gap-4 overflow-y-auto">
      {@render thoughtDetailArea()}
      <Separator orientation="vertical" />
      <EchoArea thoughtId={thought.id} />
    </div>
  </Dialog.Content>
</Dialog.Root>
