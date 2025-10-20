<script lang="ts">
  import { Textarea } from '$lib/components/ui/textarea';
  import { Button } from '$lib/components/ui/button';
  import { Send } from '@lucide/svelte';
  import { State } from '../shared.svelte';
  import { handleUserInput } from '../utils';

  async function handleSend() {
    if (!State.inputValue.trim()) return;
    await handleUserInput(State.inputValue);
    State.inputValue = '';
  }

  function handleKeyPress(event: KeyboardEvent) {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      handleSend();
    }
  }
</script>

<div class="relative">
  <Textarea
    bind:value={State.inputValue}
    onkeypress={handleKeyPress}
    placeholder="写下你的想法..."
    class="max-h-40 pb-12"
  />
  <Button
    size="icon"
    onclick={handleSend}
    disabled={!State.inputValue.trim()}
    class="absolute right-2 bottom-2"
  >
    <Send />
  </Button>
</div>
