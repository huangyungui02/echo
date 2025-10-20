<script lang="ts">
  import ResonanceMessage from './resonance-message.svelte';
  import SoulerMessage from './souler-message.svelte';
  import TextMessage from './text-message.svelte';
  import UserMessage from './user-message.svelte';
  import HintMessage from './hint-message.svelte';
  import type { Message } from '$lib/types/common';

  const { message }: { message: Message } = $props();
</script>

{#if message.type === 'UserInput'}
  <UserMessage content={message.content} />
{:else if message.type === 'Text'}
  <TextMessage content={message.content} />
{:else if message.type === 'Resonance'}
  <ResonanceMessage content={message.content} />
{:else if message.type === 'Souler'}
  <SoulerMessage content={message.content} />
{:else if message.type === 'Hint'}
  <HintMessage content={message.content} />
{/if}
