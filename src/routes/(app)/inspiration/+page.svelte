<script lang="ts">
  import { Textarea } from '$lib/components/ui/textarea';
  import { Button } from '$lib/components/ui/button';
  import { Send, PenTool } from '@lucide/svelte';
  import { createThought } from '$lib/api/thought';
  import { inspirationState } from '../shared.svelte';

  async function handlePublish() {
    if (!inspirationState.inputValue.trim()) return;
    try {
      const result = await createThought(inspirationState.inputValue.trim());
      if (result.success) {
        alert('发布成功！');
        inspirationState.inputValue = ''; // 发布成功后清空输入
      } else {
        console.error('Error response:', result);
        alert('发布失败，请稍后重试。');
      }
    } catch (error) {
      console.error('Error publishing thought:', error);
      alert('发布失败，请稍后重试。');
    }
  }
</script>

<div class="flex h-full flex-col items-center justify-center gap-10">
  <div class="flex items-center gap-2">
    <PenTool class="h-5 w-5" />
    <span class="text-lg font-medium">写下此刻的感悟</span>
  </div>

  <div class="flex w-full flex-col justify-center gap-4">
    <Textarea
      bind:value={inspirationState.inputValue}
      placeholder="在这里记录你的真实想法、感悟或者内心的声音..."
      maxlength={3000}
      autofocus
      class="max-h-[50vh] min-h-40 font-serif"
    />
    <div class="flex items-center justify-between">
      <p class="text-sm text-muted-foreground">
        {inspirationState.inputValue.length} 字符
      </p>
      <Button onclick={() => handlePublish()} disabled={!inspirationState.inputValue.trim()}>
        <Send class="h-4 w-4" />
        发布
      </Button>
    </div>
  </div>
</div>
