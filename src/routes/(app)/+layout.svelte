<script lang="ts">
  import { goto, invalidate } from '$app/navigation';
  import {
    Sparkles,
    Disc2,
    Users,
    LogOut,
    Settings,
    ChevronUp,
    Pencil,
    House,
    User
  } from '@lucide/svelte';
  import * as Sidebar from '$lib/components/ui/sidebar';
  import { Avatar, AvatarImage, AvatarFallback } from '$lib/components/ui/avatar';
  import * as DropdownMenu from '$lib/components/ui/dropdown-menu';
  import { ModeWatcher } from 'mode-watcher';
  import type { LayoutProps } from './$types';
  import { userState } from '$lib/components/shared.svelte';
  import { page } from '$app/state';

  let currentView = $derived(page.url.pathname);

  let { data, children }: LayoutProps = $props();
  let { session, supabase, userInfo } = data;

  userState.id = userInfo.id;
  userState.name = userInfo.name;
  userState.avatarUrl = userInfo.avatarUrl;

  const menuItems = [
    {
      href: '/star-sea',
      title: '星海',
      subtitle: '与AI对话，探索共鸣',
      icon: Sparkles
    },
    {
      href: '/connect',
      title: '连接',
      subtitle: '与灵魂旅人相伴',
      icon: Users
    },
    {
      href: '/inspiration',
      title: '灵感',
      subtitle: '表达真实的自己',
      icon: Pencil
    },
    {
      href: '/profile',
      title: '心舍',
      subtitle: '你的灵魂之所',
      icon: House
    }
  ];

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    await goto('/auth');
  };

  $effect(() => {
    const { data } = supabase.auth.onAuthStateChange((_, newSession) => {
      if (newSession?.expires_at !== session?.expires_at) {
        invalidate('supabase:auth');
      }
    });
    return () => data.subscription.unsubscribe();
  });
</script>

{#snippet sidebar()}
  <Sidebar.Root variant="floating">
    <Sidebar.Header>
      <div class="mt-4 ml-8 flex items-center gap-2">
        <Disc2 class="h-6 w-6" />
        <span class="text-xl font-medium text-foreground">Echo</span>
      </div>
    </Sidebar.Header>
    <Sidebar.Content class="p-4">
      <Sidebar.Menu>
        {#each menuItems as item (item.href)}
          <Sidebar.MenuItem>
            <Sidebar.MenuButton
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
            </Sidebar.MenuButton>
          </Sidebar.MenuItem>
        {/each}
      </Sidebar.Menu>
    </Sidebar.Content>
    <Sidebar.Footer>
      <DropdownMenu.Root>
        <DropdownMenu.Trigger>
          {#snippet child({ props })}
            <button
              {...props}
              class="flex w-full items-center gap-3 rounded-lg p-3 transition-colors hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
            >
              <Avatar class="h-8 w-8">
                <AvatarImage
                  src={userInfo.avatarUrl || ''}
                  alt={userInfo.name || session!.user.email || '用户头像'}
                />
                <AvatarFallback class="text-xs">
                  {userInfo.name
                    ? userInfo.name.charAt(0).toUpperCase()
                    : session!.user.email
                      ? session!.user.email.charAt(0).toUpperCase()
                      : 'U'}
                </AvatarFallback>
              </Avatar>
              <div class="min-w-0 flex-1 text-left">
                <div class="truncate text-sm font-medium">
                  {userInfo.name || session!.user.email || '未知用户'}
                </div>
                <div class="text-xs text-muted-foreground">点击查看更多</div>
              </div>
              <ChevronUp class="h-4 w-4 text-muted-foreground" />
            </button>
          {/snippet}
        </DropdownMenu.Trigger>
        <DropdownMenu.Content side="top" align="start" class="w-56">
          <DropdownMenu.Item class="cursor-pointer">
            <User class="mr-2 h-4 w-4" />
            个人资料
          </DropdownMenu.Item>
          <DropdownMenu.Item class="cursor-pointer">
            <Settings class="mr-2 h-4 w-4" />
            设置
          </DropdownMenu.Item>
          <DropdownMenu.Separator />
          <DropdownMenu.Item
            onclick={handleSignOut}
            class="cursor-pointer text-red-600 focus:text-red-600"
          >
            <LogOut class="mr-2 h-4 w-4" />
            退出登录
          </DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu.Root>
    </Sidebar.Footer>
  </Sidebar.Root>
{/snippet}

<Sidebar.Provider>
  <ModeWatcher />
  {@render sidebar()}
  <main class="mx-auto h-screen max-w-4xl flex-1 overflow-auto p-10">
    {@render children?.()}
  </main>
</Sidebar.Provider>
