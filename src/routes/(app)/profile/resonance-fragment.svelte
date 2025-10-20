<script lang="ts">
  import * as Card from '$lib/components/ui/card';
  import { Avatar, AvatarFallback, AvatarImage } from '$lib/components/ui/avatar';
  import { Badge } from '$lib/components/ui/badge';
  import { Ellipsis, Trash2 } from '@lucide/svelte';
  import * as DropdownMenu from '$lib/components/ui/dropdown-menu';
  import { deleteResonance } from '$lib/api/resonance';

  async function handleDeleteResonance(thoughtId: string) {
    const response = await deleteResonance(thoughtId);
    if (response.success) {
      resonances = resonances.filter((item) => item.thoughtId !== thoughtId);
    } else {
      console.error('Failed to delete resonance');
    }
  }

  export interface ResonanceFragmentProps {
    id: string;
    title: string;
    content: string;
    thoughtId: string;
    userName: string;
    userId: string;
    userAvatarUrl?: string;
    tags?: string[];
    timestamp: Date;
  }

  let { resonances }: { resonances: ResonanceFragmentProps[] } = $props();
</script>

{#snippet option(thoughtId: string)}
  <DropdownMenu.Root>
    <DropdownMenu.Trigger>
      {#snippet child({ props })}
        <Ellipsis class="h-5 w-5" {...props} />
      {/snippet}
    </DropdownMenu.Trigger>
    <DropdownMenu.Content>
      <DropdownMenu.Item onclick={() => handleDeleteResonance(thoughtId)}>
        <Trash2 class="h-5 w-5" />
        取消共鸣
      </DropdownMenu.Item>
    </DropdownMenu.Content>
  </DropdownMenu.Root>
{/snippet}

<div class="flex w-full flex-col items-center gap-6">
  {#each resonances as resonance}
    <Card.Root class="w-full">
      <Card.Header>
        <div class="flex w-full items-center justify-between">
          <span class="font-echo text-xl font-medium">{resonance.title}</span>
          <div class="flex items-center gap-4">
            <span class="text-muted-foreground">{resonance.timestamp.toLocaleDateString()}</span>
            {@render option(resonance.id)}
          </div>
        </div>
      </Card.Header>
      <Card.Content>
        <span class="font-echo leading-relaxed">{resonance.content}</span>
      </Card.Content>
      <Card.Footer>
        <div class="flex w-full items-center justify-between">
          <div class="flex items-center gap-2">
            {#each resonance.tags || [] as tag}
              <Badge variant="secondary">{tag}</Badge>
            {/each}
          </div>
          <div class="flex items-center gap-2 overflow-hidden">
            <Avatar class="h-5 w-5">
              <AvatarImage src={resonance.userAvatarUrl} alt={resonance.userName} />
              <AvatarFallback>{resonance.userName?.[0] ?? '?'}</AvatarFallback>
            </Avatar>
            <span class="max-w-[120px] overflow-clip text-ellipsis whitespace-nowrap"
              >{resonance.userName}</span
            >
          </div>
        </div>
      </Card.Footer>
    </Card.Root>
  {/each}
</div>
