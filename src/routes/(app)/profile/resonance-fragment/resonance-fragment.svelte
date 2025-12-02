<script lang="ts">
  import * as Card from '$lib/components/ui/card';
  import { Avatar, AvatarFallback, AvatarImage } from '$lib/components/ui/avatar';
  import { Badge } from '$lib/components/ui/badge';
  import { Ellipsis, Trash2 } from '@lucide/svelte';
  import { Button } from '$lib/components/ui/button';
  import * as DropdownMenu from '$lib/components/ui/dropdown-menu';
  import { deleteResonance } from '$lib/api/resonance';
  import type { ThoughtOfResonance } from '$lib/types/common';
  import { isErrorResponse } from '$lib/types/api';
  import ThoughtDialog from './thought-dialog.svelte';

  async function handleDeleteResonance(thoughtId: string) {
    const response = await deleteResonance(thoughtId);
    if (isErrorResponse(response)) {
      console.error('Failed to delete resonance', response.error);
    } else {
      resonances = resonances.filter((item) => item.id !== thoughtId);
    }
  }

  let { resonances }: { resonances: ThoughtOfResonance[] } = $props();
</script>

{#snippet option(thoughtId: string)}
  <DropdownMenu.Root>
    <DropdownMenu.Trigger>
      {#snippet child({ props })}
        <Button variant="ghost" size="icon" {...props}><Ellipsis class="h-5 w-5" /></Button>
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
  {#each resonances as resonance (resonance.id)}
    <Card.Root class="w-full">
      <Card.Header>
        <div class="flex w-full items-center justify-between">
          <span class="font-echo text-lg font-medium">{resonance.title}</span>
          <div class="flex items-center gap-2">
            <span class="text-muted-foreground"
              >{new Date(resonance.updatedAt).toLocaleString()}</span
            >
            {@render option(resonance.id)}
          </div>
        </div>
      </Card.Header>
      <Card.Content>
        <ThoughtDialog thought={resonance}>
          <div class="line-clamp-5 text-left font-echo leading-relaxed whitespace-pre-wrap">
            {resonance.content}
          </div>
        </ThoughtDialog>
      </Card.Content>
      <Card.Footer>
        <div class="flex w-full items-center justify-between">
          <div class="flex items-center gap-2">
            {#each resonance.tags || [] as tag}
              <Badge variant="secondary">{tag}</Badge>
            {/each}
          </div>
          <Button variant="link" href={`/souler/${resonance.userId}`}>
            <Avatar class="h-5 w-5">
              <AvatarImage src={resonance.userAvatarUrl} alt={resonance.userName} />
              <AvatarFallback>{resonance.userName?.[0] ?? '?'}</AvatarFallback>
            </Avatar>
            <span class="max-w-[120px] overflow-clip text-ellipsis">{resonance.userName}</span>
          </Button>
        </div>
      </Card.Footer>
    </Card.Root>
  {/each}
</div>
