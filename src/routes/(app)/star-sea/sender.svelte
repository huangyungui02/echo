<script lang="ts">
  import { Textarea } from '$lib/components/ui/textarea';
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

  function handleSend() {
    if (inputValue.trim()) {
      onSend(inputValue);
      inputValue = '';
    }
  }
</script>

<div class="relative">
  <Textarea
    bind:value={inputValue}
    onkeypress={handleKeyPress}
    placeholder="写下你的想法..."
    class="max-h-40 pb-12"
  />
  <Button
    size="icon"
    onclick={handleSend}
    disabled={!inputValue.trim()}
    class="absolute right-2 bottom-2"
  >
    <Send />
  </Button>
</div>
