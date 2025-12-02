<script lang="ts">
  import { Send, Trash } from '@lucide/svelte';
  import { tick } from 'svelte';
  import { toast } from 'svelte-sonner';
  import { getMessages, sendMessage } from '$lib/api/connect';
  import { userState } from '$lib/components/shared.svelte';
  import * as Avatar from '$lib/components/ui/avatar';
  import { Button } from '$lib/components/ui/button';
  import { Input } from '$lib/components/ui/input';
  import * as Item from '$lib/components/ui/item';
  import { ScrollArea } from '$lib/components/ui/scroll-area';
  import { Ellipsis } from '@lucide/svelte';
  import { isErrorResponse } from '$lib/types/api';
  import { Separator } from '$lib/components/ui/separator';
  import * as DropdownMenu from '$lib/components/ui/dropdown-menu';
  import type { SubscriptionMessage, ConversationMessage, Conversation } from '$lib/types/common';
  import { formatTime, subscribe } from './utils';
  import { onMount } from 'svelte';
  import { getSoulerNameAndAvatarUrl } from '$lib/api/profile';
  import { goto } from '$app/navigation';
  const { data } = $props();
  let messages: ConversationMessage[] = $state([]);
  let conversations: Conversation[] = $state([]);
  let userInput = $state('');
  let selectedConversationId = $state('');
  let chatScrollAreaRef = $state<HTMLDivElement | null>(null);

  onMount(() => {
    conversations = data.conversations;
  });

  async function handleConversationClick(conversationId: string) {
    selectedConversationId = conversationId;
    const res = await getMessages(conversationId);
    if (!isErrorResponse(res) && res.data) {
      messages = res.data;
      subscribe(data.supabase, handleNewMessage);
      await scrollToBottom();
    }
  }

  async function scrollToBottom() {
    await tick();
    if (chatScrollAreaRef) {
      const viewport = chatScrollAreaRef.querySelector(
        '[data-slot="scroll-area-viewport"]'
      ) as HTMLElement;
      if (viewport) {
        viewport.scrollTo({
          top: viewport.scrollHeight
        });
      }
    }
  }

  async function handleSendMessage() {
    if (userInput.trim() === '') return;
    const res = await sendMessage(selectedConversationId, userInput.trim());
    if (!isErrorResponse(res)) {
      messages.push(res.data);
      userInput = '';
      await scrollToBottom();
    } else {
      toast.error(res.error?.message || '发送失败');
    }
  }

  function handleKeydown(event: KeyboardEvent) {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      handleSendMessage();
    }
  }

  async function handleClickUser(soulerId: string) {
    await goto(`/souler/${soulerId}`);
  }

  async function handleNewMessage(message: SubscriptionMessage) {
    if (message.conversationId === selectedConversationId) {
      messages.push({
        id: message.id,
        senderId: message.senderId,
        text: message.text,
        metadata: message.metadata,
        createdAt: message.createdAt
      });
      await scrollToBottom();
    } else {
      const conversation = conversations.find(
        (conversation) => conversation.id === message.conversationId
      );
      if (conversation) {
        conversation.unreadCount++;
        conversation.message = message.text;
        conversation.updatedAt = message.createdAt;
        conversations.splice(conversations.indexOf(conversation), 1);
        conversations.unshift(conversation);
      } else {
        const souler = await getSoulerNameAndAvatarUrl(message.senderId);
        if (souler) {
          conversations.unshift({
            id: message.conversationId,
            soulerId: message.senderId,
            soulerName: souler.name,
            soulerAvatarUrl: souler.avatarUrl,
            unreadCount: 1,
            message: message.text,
            updatedAt: message.createdAt
          });
        }
      }
    }
  }
</script>

{#snippet conversationArea()}
  <ScrollArea class="h-full px-2 py-4">
    <Item.Group class="space-y-2">
      {#each conversations as item (item.soulerId)}
        <Item.Root
          onclick={() => handleConversationClick(item.id)}
          class="cursor-pointer p-2 hover:bg-accent {selectedConversationId === item.id &&
            'bg-accent'}"
        >
          <Item.Media>
            <Avatar.Root>
              <Avatar.Image src={item.soulerAvatarUrl} />
              <Avatar.Fallback>{item.soulerName.charAt(0).toUpperCase()}</Avatar.Fallback>
            </Avatar.Root>
          </Item.Media>
          <Item.Content>
            <div class="flex w-full flex-col gap-2">
              <div class="flex items-center justify-between">
                <div class="overflow-clip text-sm font-medium text-ellipsis whitespace-nowrap">
                  {item.soulerName}
                </div>
                <div class="text-sm text-muted-foreground">
                  {formatTime(item.updatedAt)}
                </div>
              </div>
              <div class="flex items-center justify-between">
                <div class="line-clamp-1 text-sm text-muted-foreground">{item.message}</div>
                {#if item.unreadCount > 0}
                  <span
                    class="flex min-h-[20px] min-w-[20px] items-center justify-center rounded-full bg-primary text-center text-xs text-primary-foreground"
                  >
                    {item.unreadCount}
                  </span>
                {/if}
              </div>
            </div>
          </Item.Content>
        </Item.Root>
      {/each}
    </Item.Group>
  </ScrollArea>
{/snippet}

{#snippet sender()}
  <div class="flex gap-2 p-2">
    <Input bind:value={userInput} placeholder="输入消息..." onkeydown={handleKeydown} />
    <Button onclick={handleSendMessage} size="icon" disabled={userInput.trim() === ''}>
      <Send />
    </Button>
  </div>
{/snippet}

{#snippet option(conversationId: string)}
  <DropdownMenu.Root>
    <DropdownMenu.Trigger>
      {#snippet child({ props })}
        <Button variant="ghost" size="icon" {...props}><Ellipsis class="h-5 w-5" /></Button>
      {/snippet}
    </DropdownMenu.Trigger>
    <DropdownMenu.Content>
      <DropdownMenu.Item>
        <Trash />
      </DropdownMenu.Item>
    </DropdownMenu.Content>
  </DropdownMenu.Root>
{/snippet}

{#snippet chatArea(messages: ConversationMessage[])}
  <div class="flex h-full flex-col">
    {#if selectedConversationId}
      {@const conversation = conversations.find(
        (conversation) => conversation.id === selectedConversationId
      )!}
      <div class="grid grid-cols-3 items-center p-2">
        <div></div>
        <div class="justify-self-center">
          <Button variant="link" onclick={() => handleClickUser(conversation.soulerId)}>
            <div class="flex items-center gap-2">
              <Avatar.Root>
                <Avatar.Image src={conversation.soulerAvatarUrl} />
                <Avatar.Fallback>{conversation.soulerName.charAt(0).toUpperCase()}</Avatar.Fallback>
              </Avatar.Root>
              <span class="font-medium">{conversation.soulerName}</span>
            </div>
          </Button>
        </div>
        <div class="justify-self-end">{@render option(conversation.id)}</div>
      </div>
      <Separator orientation="horizontal" />
    {/if}
    <ScrollArea bind:ref={chatScrollAreaRef} class="flex-1 overflow-hidden p-4">
      <div class="flex flex-col gap-2">
        {#each messages as msg (msg.id)}
          <div
            class="text-sm text-muted-foreground {msg.senderId === userState.id
              ? 'text-right'
              : 'text-left'}"
          >
            {formatTime(msg.createdAt)}
          </div>
          {#if msg.senderId === userState.id}
            <div
              class="max-w-[80%] self-end rounded-lg bg-primary p-2 font-echo text-primary-foreground"
            >
              {msg.text}
            </div>
          {:else}
            <div
              class="max-w-[80%] self-start rounded-lg bg-secondary p-2 font-echo text-secondary-foreground"
            >
              {msg.text}
            </div>
          {/if}
        {/each}
      </div>
    </ScrollArea>
    {#if selectedConversationId}
      <Separator orientation="horizontal" />
      {@render sender()}
    {/if}
  </div>
{/snippet}

<div class="flex h-full rounded-lg border border-border">
  <div class="w-1/3">
    {@render conversationArea()}
  </div>
  <Separator orientation="vertical" />
  <div class="flex-1">
    {@render chatArea(messages)}
  </div>
</div>
