<script lang="ts">
  let { data } = $props();
  let { profile, thoughts } = data;

  import * as Avatar from '$lib/components/ui/avatar';
  import * as Card from '$lib/components/ui/card';
  import { Badge } from '$lib/components/ui/badge';
  import { Button } from '$lib/components/ui/button';
  import { UserPlus, Ellipsis, Sparkles, Disc2 } from '@lucide/svelte';
</script>

{#snippet soulPortrait()}
  <div class="flex w-full flex-col items-center gap-6">
    <span class="text-lg font-medium">灵魂画像</span>
    <Card.Root class="w-full">
      <Card.Content>
        {#if profile.soulPortrait}
          {profile.soulPortrait}
        {:else}
          <div class="flex flex-col items-center gap-4 py-6 text-center text-muted-foreground">
            <span>还没有灵魂画像，去生成一个吧。</span>
            <Button>生成灵魂画像</Button>
          </div>
        {/if}
      </Card.Content>
    </Card.Root>
  </div>
{/snippet}

{#snippet soulFragments()}
  <div class="flex w-full flex-col items-center gap-6">
    <span class="text-lg font-medium">灵魂碎片 {thoughts.length}</span>
    {#each thoughts as thought}
      <Card.Root class="w-full">
        <Card.Header>
          <!-- <Card.Title>{thought.title}</Card.Title> -->
          <div class="flex w-full items-center justify-between">
            <span class="text-lg font-medium">{thought.title}</span>
            <div class="flex items-center gap-4">
              <span class="text-muted-foreground">{thought.updatedAt.toLocaleDateString()}</span>
              <Ellipsis class="h-5 w-5" />
            </div>
          </div>
        </Card.Header>
        <Card.Content>
          <span>{thought.content}</span>
        </Card.Content>
        <Card.Footer>
          <div class="flex w-full items-center justify-between">
            <div class="flex items-center gap-2">
              {#each thought.tags || [] as tag}
                <Badge variant="secondary">{tag}</Badge>
              {/each}
            </div>
            <div class="flex items-center gap-4">
              <div class="flex items-center gap-2">
                <Sparkles class="h-5 w-5" />
                <span class="font-medium">{thought.resonanceCount}</span>
              </div>
              <div class="flex items-center gap-2">
                <Disc2 class="h-5 w-5" />
                <span class="font-medium">{thought.echoCount}</span>
              </div>
            </div>
          </div>
        </Card.Footer>
      </Card.Root>
    {/each}
  </div>
{/snippet}

<div class="font-demo flex flex-col items-center gap-10">
  <div class="flex flex-col items-center justify-center gap-6">
    <Avatar.Root class="h-20 w-20">
      <Avatar.Image src={profile.avatarUrl || ''} alt={profile.name || ''} />
      <Avatar.Fallback>{profile.name.charAt(0).toUpperCase()}</Avatar.Fallback>
    </Avatar.Root>
    <div class="flex flex-col items-center justify-center">
      <h1 class="text-xl font-semibold">{profile.name}</h1>
    </div>
  </div>

  <div class="flex w-full justify-between">
    <div class="flex flex-row items-center justify-center gap-10">
      <div class="flex flex-col items-center justify-center gap-1">
        <span class="text-xl font-semibold">{profile.followingCount}</span>
        <span class="text-sm">关注</span>
      </div>
      <div class="flex flex-col items-center justify-center gap-1">
        <span class="text-xl font-semibold">{profile.followersCount}</span>
        <span class="text-sm">被关注</span>
      </div>
      <div class="flex flex-col items-center justify-center gap-1">
        <span class="text-xl font-semibold">{profile.soulValue}</span>
        <span class="text-sm">灵魂值</span>
      </div>
    </div>
    <div class="flex items-center justify-center gap-4">
      <span class="text-muted-foreground">ID: {profile.id}</span>
      <Button>
        <UserPlus class="h-5 w-5" />
        关注
      </Button>
    </div>
  </div>

  {@render soulPortrait()}
  {@render soulFragments()}
</div>
