<script lang="ts">
  import { Card, CardContent } from '$lib/components/ui/card';
  import { Avatar, AvatarFallback, AvatarImage } from '$lib/components/ui/avatar';
  import { Badge } from '$lib/components/ui/badge';
  import { Ellipsis, Trash2 } from '@lucide/svelte';
  import * as DropdownMenu from '$lib/components/ui/dropdown-menu';
  import { deleteResonance } from '$lib/api/resonance';

  async function handleDeleteResonance(thoughtId: string) {
    const response = await deleteResonance(thoughtId);
    if (response.success) {
      content = content.filter((item) => item.thoughtId !== thoughtId);
    } else {
      console.error('Failed to delete resonance');
    }
  }

  export interface StarTrailProps {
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

  let { content }: { content: StarTrailProps[] } = $props();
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

<div class="mt-2 space-y-2">
  {#each content as item (item.id)}
    <Card>
      <CardContent>
        <div class="space-y-2">
          <!-- 标题 -->
          <div class="mb-3 flex items-start justify-between">
            <h3 class="flex-1 font-semibold">{item.title}</h3>
            {@render option(item.thoughtId)}
          </div>

          <!-- 内容 -->
          <p class="mb-4 text-sm whitespace-pre-wrap text-muted-foreground">
            {item.content}
          </p>

          <!-- 底部：用户信息和标签 -->
          <div class="flex items-center justify-between">
            <!-- 用户信息 -->
            <div class="flex items-center space-x-2">
              <Avatar class="h-4 w-4">
                <AvatarImage src={item.userAvatarUrl} alt={item.userName} />
                <AvatarFallback class="bg-gradient-to-br text-xs font-medium">
                  {item.userName.slice(0, 2)}
                </AvatarFallback>
              </Avatar>
              <div class="flex items-center space-x-2 text-xs text-muted-foreground">
                <span class="font-medium">{item.userName}</span>
                <span>•</span>
                <span>
                  {item.timestamp.toLocaleDateString()}
                  {item.timestamp.toLocaleTimeString()}
                </span>
              </div>
            </div>

            <!-- 标签 -->
            {#if item.tags && item.tags.length > 0}
              <div class="flex flex-wrap gap-2">
                {#each item.tags as tag}
                  <Badge variant="secondary" class="text-xs">{tag}</Badge>
                {/each}
              </div>
            {/if}
          </div>
        </div>
      </CardContent>
    </Card>
  {/each}
</div>
