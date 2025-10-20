<script lang="ts">
  import * as Card from '$lib/components/ui/card';
  import ResonanceCard from './resonance-card.svelte';
  import type { Resonance } from '$lib/types/common';
  import { Puzzle } from '@lucide/svelte';
  import { Separator } from '$lib/components/ui/separator';

  let { content }: { content: Resonance[] } = $props();
</script>

<div class="flex justify-center">
  <Card.Root>
    <Card.Header>
      <Card.Title class="flex items-center justify-center gap-2 text-center">
        <Puzzle class="h-5 w-5" />
        <span class="font-echo">共鸣碎片</span>
      </Card.Title>
    </Card.Header>
    <Card.Content class="grid grid-cols-1 gap-4 md:grid-cols-2">
      {#each content as resonance (resonance.id)}
        <ResonanceCard {resonance} />
      {/each}
    </Card.Content>
  </Card.Root>
</div>
