<script lang="ts">
  import { toast } from 'svelte-sonner';

  import * as Dialog from '$lib/components/ui/dialog';
  import { Textarea } from '$lib/components/ui/textarea';
  import { Button, buttonVariants } from '$lib/components/ui/button';
  import { Send, Pencil, X } from '@lucide/svelte';
  import { createThought } from '$lib/api/thought';
  import { handleUserInput } from '../utils';

  let open = $state(false);
  let inputValue = $state('');
  let isPublishing = $state(false);

  async function handlePublish() {
    if (!inputValue.trim() || isPublishing) return;

    isPublishing = true;
    try {
      const result = await createThought(inputValue.trim());
      if (result.success) {
        handleUserInput(inputValue.trim());
        inputValue = '';
        open = false;
        toast.success('发布成功');
      } else {
        console.error('Error response:', result);
        toast.error('发布失败，请稍后重试。');
      }
    } catch (error) {
      console.error('Error publishing thought:', error);
      toast.error('发布失败，请稍后重试。');
    } finally {
      isPublishing = false;
    }
  }

  function handleClose() {
    inputValue = '';
    open = false;
  }

  function handleKeydown(event: KeyboardEvent) {
    if (event.key === 'Escape') {
      handleClose();
    }
  }
</script>

<svelte:window onkeydown={handleKeydown} />

<Dialog.Root bind:open>
  <Dialog.Trigger class={buttonVariants({ variant: 'outline' })}>
    <Pencil />
    发布想法
  </Dialog.Trigger>
  <Dialog.Content class="sm:max-w-2xl">
    <Dialog.Header>
      <Dialog.Title class="flex items-center gap-2">
        <Pencil class="h-5 w-5" />
        写下你的想法
      </Dialog.Title>
    </Dialog.Header>

    <div class="flex flex-1 flex-col gap-4 py-4">
      <Textarea
        bind:value={inputValue}
        placeholder="在这里记录你的真实想法、感悟或者内心的声音..."
        maxlength={3000}
        autofocus
        class="min-h-40 flex-1 font-echo"
        disabled={isPublishing}
      />

      <div class="flex items-center justify-between">
        <div class="text-sm text-muted-foreground">
          {inputValue.length} / 3000 字符
        </div>
        <div class="flex gap-2">
          <Button variant="outline" onclick={handleClose} disabled={isPublishing}>
            <X class="h-4 w-4" />
            取消
          </Button>
          <Button onclick={handlePublish} disabled={!inputValue.trim() || isPublishing}>
            <Send class="h-4 w-4" />
            {isPublishing ? '发布中...' : '发布'}
          </Button>
        </div>
      </div>
    </div>
  </Dialog.Content>
</Dialog.Root>
