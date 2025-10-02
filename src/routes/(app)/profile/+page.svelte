<script lang="ts">
  let { data } = $props();
  let { profile, thoughts, resonances } = data;

  import * as Avatar from '$lib/components/ui/avatar';
  import * as Card from '$lib/components/ui/card';
  import { Button } from '$lib/components/ui/button';
  import { Tabs, TabsList, TabsTrigger, TabsContent } from '$lib/components/ui/tabs';
  import ResonanceFragment from './resonance-fragment.svelte';
  import SoulFragment from './soul-fragment.svelte';
  import { UserPlus } from '@lucide/svelte';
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

  <div class="flex flex-row items-center justify-center gap-12">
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

  <div class="flex w-full items-center justify-center gap-12">
    <span class="text-muted-foreground">ID: {profile.id}</span>
    <Button>
      <UserPlus class="h-5 w-5" />
      关注
    </Button>
  </div>

  {@render soulPortrait()}

  <div class="w-full">
    <Tabs value="thoughts" class="w-full space-y-4">
      <TabsList class="grid w-full grid-cols-2">
        <TabsTrigger value="thoughts">灵魂碎片</TabsTrigger>
        <TabsTrigger value="resonances">共鸣碎片</TabsTrigger>
      </TabsList>
      <TabsContent value="thoughts">
        <SoulFragment {thoughts} />
      </TabsContent>
      <TabsContent value="resonances">
        <ResonanceFragment {resonances} />
      </TabsContent>
    </Tabs>
  </div>
</div>
