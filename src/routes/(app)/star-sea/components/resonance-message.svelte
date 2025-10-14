<script lang="ts">
  import * as Card from '$lib/components/ui/card';
  import ResonanceCard from './resonance-card.svelte';
  import type { Resonance } from '$lib/types/common';

  let { content }: { content: Resonance[] } = $props();
</script>

<div class="flex justify-center">
  <Card.Root class="gap-2 p-2">
    <div class="flex justify-center">
      <span class="text-lg font-medium">共鸣碎片</span>
    </div>
    <Card.Content class="grid grid-cols-1 gap-4 p-2 md:grid-cols-2">
      {#each content as resonance (resonance.id)}
        <ResonanceCard {resonance} />
      {/each}
    </Card.Content>
  </Card.Root>
</div>
