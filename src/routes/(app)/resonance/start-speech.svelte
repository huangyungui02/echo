<script lang="ts">
  import { Card, CardContent } from '$lib/components/ui/card';
  import { Avatar, AvatarFallback, AvatarImage } from '$lib/components/ui/avatar';
  import { Sparkle, Disc2 } from '@lucide/svelte';

  export interface StartSpeechProps {
    id: string;
    type: 'sparkle' | 'echo';
    content?: string;
    originalContent: string;
    userName: string;
    userID: string;
    userAvatarUrl: string;
    timestamp: string;
    isRead?: boolean;
  }

  function getTypeIcon(type: string) {
    switch (type) {
      case 'sparkle':
        return Sparkle;
      case 'echo':
        return Disc2;
      default:
        return null;
    }
  }

  function getTypeText(type: string) {
    switch (type) {
      case 'sparkle':
        return '对你的灵感产生了共鸣';
      case 'echo':
        return '留下了回响';
      default:
        return '';
    }
  }

  let { content }: { content: StartSpeechProps[] } = $props();
</script>

<div class="mt-2 space-y-2">
  {#each content as item (item.id)}
    {@const Icon = getTypeIcon(item.type)}
    <Card>
      <CardContent>
        <div class="space-y-2">
          <div class="flex items-center gap-2">
            <!-- 用户头像 -->
            <Avatar class="h-6 w-6">
              <AvatarImage src={item.userAvatarUrl} alt={item.userName} />
              <AvatarFallback class="bg-gradient-to-br text-sm font-medium">
                {item.userName.slice(0, 2)}
              </AvatarFallback>
            </Avatar>
            <!-- 用户信息和动作 -->
            <div class="flex flex-1 items-center gap-2">
              <span class="font-semibold text-foreground">{item.userName}</span>
              <div class="flex items-center gap-1 text-muted-foreground">
                <Icon class="h-4 w-4" />
                <span class="text-sm">{getTypeText(item.type)}</span>
              </div>
              <span class="ml-auto text-xs text-muted-foreground">
                {item.timestamp}
              </span>
            </div>
          </div>
          <!-- 共鸣/评论内容 -->
          {#if item.content}
            <p class="leading-relaxed text-foreground">
              "{item.content}"
            </p>
          {/if}
          <!-- 原始内容引用 -->
          <div class="border-l border-muted-foreground bg-muted p-4">
            <p class="text-xs leading-relaxed text-muted-foreground">
              {item.originalContent}
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  {/each}
</div>
