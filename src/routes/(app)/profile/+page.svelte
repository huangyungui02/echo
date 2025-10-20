<script lang="ts">
  let { data } = $props();
  let { profile, thoughts, resonances } = data;

  import * as Avatar from '$lib/components/ui/avatar';
  import { Button } from '$lib/components/ui/button';
  import { Tabs, TabsList, TabsTrigger, TabsContent } from '$lib/components/ui/tabs';
  import ResonanceFragment from './resonance-fragment.svelte';
  import SoulFragment from './soul-fragment.svelte';
  import { UserPlus } from '@lucide/svelte';
  import SoulPortrait from './soul-portrait.svelte';
</script>

<div class="flex flex-col items-center gap-10">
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
      <span class="text-sm">连接</span>
    </div>
    <div class="flex flex-col items-center justify-center gap-1">
      <span class="text-xl font-semibold">{profile.followersCount}</span>
      <span class="text-sm">被连接</span>
    </div>
    <div class="flex flex-col items-center justify-center gap-1">
      <span class="text-xl font-semibold">{profile.soulValue}</span>
      <span class="text-sm">灵魂值</span>
    </div>
  </div>

  <div class="flex w-full items-center justify-center gap-12">
    <span class="text-muted-foreground">ID: {profile.id}</span>
    <!-- <Button>
      <UserPlus class="h-5 w-5" />
      连接
    </Button> -->
  </div>

  <SoulPortrait soulPortrait={profile.soulPortrait} soulIdentity={profile.soulIdentity} />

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
