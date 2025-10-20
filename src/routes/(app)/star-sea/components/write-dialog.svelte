<script lang="ts">
  import { Dialog, DialogContent, DialogHeader, DialogTitle } from '$lib/components/ui/dialog';
  import { Textarea } from '$lib/components/ui/textarea';
  import { Button } from '$lib/components/ui/button';
  import { Send, Pencil, X } from '@lucide/svelte';
  import { createThought } from '$lib/api/thought';

  let {
    open = $bindable(false),
    onClose
  }: {
    open?: boolean;
    onClose?: () => void;
  } = $props();

  let inputValue = $state('');
  let isPublishing = $state(false);

  async function handlePublish() {
    if (!inputValue.trim() || isPublishing) return;

    isPublishing = true;
    try {
      const result = await createThought(inputValue.trim());
      if (result.success) {
        // 发布成功后清空输入并关闭dialog
        inputValue = '';
        open = false;
        onClose?.();
        // 可以添加成功提示
        console.log('想法发布成功！');
      } else {
        console.error('Error response:', result);
        alert('发布失败，请稍后重试。');
      }
    } catch (error) {
      console.error('Error publishing thought:', error);
      alert('发布失败，请稍后重试。');
    } finally {
      isPublishing = false;
    }
  }

  function handleClose() {
    inputValue = '';
    open = false;
    onClose?.();
  }

  // 监听ESC键关闭dialog
  function handleKeydown(event: KeyboardEvent) {
    if (event.key === 'Escape') {
      handleClose();
    }
  }
</script>

<svelte:window onkeydown={handleKeydown} />

<Dialog bind:open>
  <DialogContent class="sm:max-w-2xl">
    <DialogHeader>
      <DialogTitle class="flex items-center gap-2">
        <Pencil class="h-5 w-5" />
        写下你的想法
      </DialogTitle>
    </DialogHeader>

    <div class="flex flex-1 flex-col gap-4 py-4">
      <Textarea
        bind:value={inputValue}
        placeholder="在这里记录你的真实想法、感悟或者内心的声音..."
        maxlength={3000}
        autofocus
        class="min-h-40 flex-1 font-serif"
        disabled={isPublishing}
      />

      <div class="flex items-center justify-between">
        <div class="text-sm text-muted-foreground">
          {inputValue.length} / 3000 字符
        </div>
        <div class="flex gap-2">
          <Button variant="outline" onclick={handleClose} disabled={isPublishing}>
            <X class="mr-1 h-4 w-4" />
            取消
          </Button>
          <Button onclick={handlePublish} disabled={!inputValue.trim() || isPublishing}>
            <Send class="mr-1 h-4 w-4" />
            {isPublishing ? '发布中...' : '发布'}
          </Button>
        </div>
      </div>
    </div>
  </DialogContent>
</Dialog>
