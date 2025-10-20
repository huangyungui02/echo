<script lang="ts">
  import * as Card from '$lib/components/ui/card';
  import { Button } from '$lib/components/ui/button';
  import { enhance } from '$app/forms';
  import { RefreshCw } from '@lucide/svelte';
  import { Skeleton } from '$lib/components/ui/skeleton';
  let { soulPortrait, soulIdentity }: { soulPortrait: string | null; soulIdentity: string | null } =
    $props();
  let isGenerating = $state(false);
</script>

{#snippet generateButton(text: string)}
  <form
    method="POST"
    action="?/updateSoulPortrait"
    use:enhance={() => {
      isGenerating = true;
      return async ({ result }) => {
        try {
          if (result.type === 'success') {
            const data = result.data as { portrait: string; identity: string };
            soulPortrait = data.portrait;
            soulIdentity = data.identity;
          }
        } finally {
          isGenerating = false;
        }
      };
    }}
  >
    <Button type="submit" variant="secondary" disabled={isGenerating} aria-busy={isGenerating}>
      <RefreshCw class={`h-5 w-5 ${isGenerating ? 'animate-spin' : ''}`} />
      {text}
    </Button>
  </form>
{/snippet}

<div class="flex w-full flex-col items-center gap-4">
  <Card.Root class="w-full">
    <Card.Content>
      {#if isGenerating}
        <div class="flex flex-col gap-4">
          <Skeleton class="h-6 w-1/3 self-center" />
          <Skeleton class="h-24 w-full" />
        </div>
      {:else if soulPortrait && soulIdentity}
        <div class="flex flex-col gap-4">
          <div class="grid w-full grid-cols-3 items-center px-4">
            <div></div>
            {#if soulIdentity}
              <div class="text-center font-echo text-lg font-medium">{soulIdentity}</div>
            {:else}
              <div class="text-center text-lg font-medium">灵魂画像</div>
            {/if}
            <div class="flex justify-end">
              {#if soulPortrait && soulIdentity && !isGenerating}
                {@render generateButton('重新生成')}
              {/if}
            </div>
          </div>
          <div class="flex flex-col gap-4">
            <span class="font-echo">{soulPortrait}</span>
          </div>
        </div>
      {:else}
        <div class="flex flex-col items-center gap-4 py-6 text-center text-muted-foreground">
          <span>还没有灵魂画像，去生成一个吧。</span>
          {@render generateButton('生成灵魂画像')}
        </div>
      {/if}
    </Card.Content>
  </Card.Root>
</div>
