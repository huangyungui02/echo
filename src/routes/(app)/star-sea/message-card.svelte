<script lang="ts">
  import { Card, CardContent } from '$lib/components/ui/card';
  import { marked } from 'marked';
  import FragmentCard, { type ResonanceFragment } from './fragment-card.svelte';

  export interface Message {
    id: string;
    text: string;
    role: 'user' | 'assistant' | 'system';
    timestamp: Date;
    fragments?: ResonanceFragment[];
  }

  let { message }: { message: Message } = $props();
</script>

<div class="flex {message.role === 'user' ? 'justify-end' : 'justify-start'}">
  <Card class="p-2 {message.role === 'user' && 'max-w-[80%] bg-primary text-primary-foreground'}">
    <CardContent class="p-2">
      {@html marked(message.text)}
      {#if message.fragments && message.fragments.length > 0}
        <div class="grid gap-4 md:grid-cols-2">
          {#each message.fragments as fragment (fragment.id)}
            <FragmentCard {fragment} />
          {/each}
        </div>
      {/if}
    </CardContent>
  </Card>
</div>
