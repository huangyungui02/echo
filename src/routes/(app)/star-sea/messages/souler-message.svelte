<script lang="ts">
  import { Card, CardContent, CardHeader, CardTitle } from '$lib/components/ui/card';
  import { Badge } from '$lib/components/ui/badge';
  import type { Souler } from '$lib/types/common';
  import * as Avatar from '$lib/components/ui/avatar';
  import { User } from '@lucide/svelte';

  let { content }: { content: Souler[] } = $props();
</script>

<div class="flex justify-center">
  <Card class="w-full max-w-xl">
    <CardHeader>
      <CardTitle class="flex items-center justify-center gap-2 text-center">
        <User class="h-5 w-5" />
        <span class="font-echo">灵魂旅人</span>
      </CardTitle>
    </CardHeader>
    <CardContent>
      {#each content as souler (souler.id)}
        <button class="flex w-full items-start gap-4 text-left hover:opacity-90 focus:outline-none">
          <Avatar.Root>
            <Avatar.Image src={souler.avatarUrl} />
            <Avatar.Fallback>{souler.name?.charAt(0).toUpperCase()}</Avatar.Fallback>
          </Avatar.Root>
          <div class="flex-1 space-y-2">
            <div class="flex items-center justify-between">
              <h3 class="line-clamp-1 font-semibold overflow-ellipsis">{souler.name}</h3>
              {#if souler.soulIdentity}
                <Badge variant="secondary" class="text-xs">
                  {souler.soulIdentity}
                </Badge>
              {/if}
            </div>
            {#if souler.soulPortrait}
              <p class="text-sm leading-relaxed text-muted-foreground">
                {souler.soulPortrait}
              </p>
            {/if}
          </div>
        </button>
      {/each}
    </CardContent>
  </Card>
</div>
