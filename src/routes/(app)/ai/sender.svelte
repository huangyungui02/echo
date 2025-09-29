<script lang="ts">
  import { Input } from '$lib/components/ui/input';
  import { Button } from '$lib/components/ui/button';
  import { Send } from '@lucide/svelte';

  let inputValue = $state('');
  let { onSend }: { onSend: (message: string) => void } = $props();

  function handleKeyPress(event: KeyboardEvent) {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      if (inputValue.trim()) {
        onSend(inputValue);
        inputValue = '';
      }
    }
  }
</script>

<div class="flex gap-2">
  <Input
    bind:value={inputValue}
    onkeypress={handleKeyPress}
    placeholder="写下你的想法..."
    class="flex-1"
  />
  <Button onclick={() => onSend(inputValue)} disabled={!inputValue.trim()}>
    <Send class="h-4 w-4" />
  </Button>
</div>
