<script lang="ts">
  import { ScrollArea } from '$lib/components/ui/scroll-area';
  import MessageCard from './components/message-card.svelte';
  import Sender from './components/sender.svelte';
  import Welcome from './components/welcome.svelte';
  import { State } from './shared.svelte';
</script>

{#if State.messages.length === 0}
  <Welcome />
{:else}
  <div class="flex h-full flex-col gap-4">
    <div class="flex-1 overflow-hidden">
      <ScrollArea class="h-full">
        <div class="flex flex-col gap-4">
          {#each State.messages as message, index (index)}
            <MessageCard {message} />
          {/each}
        </div>
      </ScrollArea>
    </div>
    <div class="sticky bottom-0">
      <Sender />
    </div>
  </div>
{/if}
<!-- <div class="flex h-full flex-col gap-4">
  <div class="flex-1 overflow-hidden">
    <ScrollArea class="h-full">
      <div class="flex flex-col gap-4">
        {#if State.messages.length === 0}
          <Welcome />
        {:else}
          {#each State.messages as message, index (index)}
            <MessageCard {message} />
          {/each}
        {/if}
      </div>
    </ScrollArea>
  </div>
  {#if State.messages.length > 0}
    <div class="sticky bottom-0">
      <Sender />
    </div>
  {/if}
</div> -->
