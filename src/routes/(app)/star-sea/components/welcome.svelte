<script lang="ts">
  import { Button } from '$lib/components/ui/button';
  import { Compass } from '@lucide/svelte';
  import { handleUserInput } from '../utils';

  function handleStartExploration() {
    handleUserInput('开启今日探索');
  }
</script>

<div class="flex h-full flex-col items-center justify-center gap-8">
  <h1 class="font-echo text-3xl font-medium text-foreground">成为自己，是世界上最浪漫的事</h1>

  <Button onclick={handleStartExploration} class="font-medium" size="lg">
    <Compass />
    开启今日探索
  </Button>
</div>
