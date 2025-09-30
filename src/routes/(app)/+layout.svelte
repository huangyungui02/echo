<script lang="ts">
  import { goto, invalidate } from '$app/navigation';
  import { onMount } from 'svelte';
  import { Sparkles, Heart, Lightbulb, User, LogOut, Settings, ChevronUp } from '@lucide/svelte';
  import {
    SidebarProvider,
    Sidebar,
    SidebarHeader,
    SidebarFooter,
    SidebarContent,
    SidebarMenu,
    SidebarMenuItem,
    SidebarMenuButton
  } from '$lib/components/ui/sidebar';
  import { Avatar, AvatarImage, AvatarFallback } from '$lib/components/ui/avatar';
  import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger
  } from '$lib/components/ui/dropdown-menu';
  import { ModeWatcher } from 'mode-watcher';

  let { data, children } = $props();
  let { session, supabase, profile } = $derived(data);

  const menuItems = [
    {
      href: '/ai',
      title: '星海',
      subtitle: '与AI对话，探索共鸣',
      icon: Sparkles
    },
    {
      href: '/inspiration',
      title: '灵感',
      subtitle: '表达真实的自己',
      icon: Lightbulb
    },
    {
      href: '/resonance',
      title: '共鸣',
      subtitle: '遇见同频的灵魂',
      icon: Heart
    },
    {
      href: '/profile',
      title: '心舍',
      subtitle: '你的灵魂之所',
      icon: User
    }
  ];

  let currentView = $state('/ai');

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    await goto('/auth');
  };

  onMount(() => {
    const { data } = supabase.auth.onAuthStateChange((_, newSession) => {
      if (newSession?.expires_at !== session?.expires_at) {
        invalidate('supabase:auth');
      }
    });
    return () => data.subscription.unsubscribe();
  });
</script>

{#snippet sidebar()}
  <Sidebar variant="sidebar">
    <SidebarHeader class="p-6">
      <h1 class="text-2xl font-medium text-foreground">Echo</h1>
    </SidebarHeader>
    <SidebarContent class="p-6">
      <SidebarMenu>
        {#each menuItems as item (item.href)}
          <SidebarMenuItem>
            <SidebarMenuButton
              onclick={() => (currentView = item.href)}
              class="h-auto w-full p-4 {currentView === item.href
                ? 'bg-sidebar-accent text-sidebar-accent-foreground'
                : 'text-muted-foreground hover:bg-sidebar-accent'}"
            >
              {#snippet child({ props })}
                <a href={item.href} {...props}>
                  <item.icon class="mr-3" />
                  <div>
                    <div class="font-medium">{item.title}</div>
                    <div class="text-xs text-muted-foreground">{item.subtitle}</div>
                  </div>
                </a>
              {/snippet}
            </SidebarMenuButton>
          </SidebarMenuItem>
        {/each}
      </SidebarMenu>
    </SidebarContent>
    <SidebarFooter>
      <DropdownMenu>
        <DropdownMenuTrigger>
          {#snippet child({ props })}
            <button
              {...props}
              class="flex w-full items-center gap-3 rounded-lg p-3 transition-colors hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
            >
              <Avatar class="h-8 w-8">
                <AvatarImage
                  src={profile.avatarUrl || ''}
                  alt={profile.name || session!.user.email || '用户头像'}
                />
                <AvatarFallback class="text-xs">
                  {profile.name
                    ? profile.name.charAt(0).toUpperCase()
                    : session!.user.email
                      ? session!.user.email.charAt(0).toUpperCase()
                      : 'U'}
                </AvatarFallback>
              </Avatar>
              <div class="min-w-0 flex-1 text-left">
                <div class="truncate text-sm font-medium">
                  {profile.name || session!.user.email || '未知用户'}
                </div>
                <div class="text-xs text-muted-foreground">点击查看更多</div>
              </div>
              <ChevronUp class="h-4 w-4 text-muted-foreground" />
            </button>
          {/snippet}
        </DropdownMenuTrigger>
        <DropdownMenuContent side="top" align="start" class="w-56">
          <DropdownMenuItem class="cursor-pointer">
            <User class="mr-2 h-4 w-4" />
            个人资料
          </DropdownMenuItem>
          <DropdownMenuItem class="cursor-pointer">
            <Settings class="mr-2 h-4 w-4" />
            设置
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem
            onclick={handleSignOut}
            class="cursor-pointer text-red-600 focus:text-red-600"
          >
            <LogOut class="mr-2 h-4 w-4" />
            退出登录
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </SidebarFooter>
  </Sidebar>
{/snippet}

<!-- 其他页面显示侧边栏 -->
<SidebarProvider>
  <ModeWatcher />
  {@render sidebar()}
  <main class="mx-auto h-screen max-w-4xl flex-1 overflow-auto p-10">
    {@render children?.()}
  </main>
</SidebarProvider>
