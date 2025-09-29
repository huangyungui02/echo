<script lang="ts">
  import { Card, CardContent, CardHeader, CardTitle } from '$lib/components/ui/card';
  import { Textarea } from '$lib/components/ui/textarea';
  import { Button } from '$lib/components/ui/button';
  import { Lightbulb, Send } from '@lucide/svelte';
  import { createThought } from '$lib/api/thought';
  let inputValue = $state('');
  async function handlePublish(inputValue: string) {
    if (!inputValue.trim()) return;
    try {
      const result = await createThought(inputValue.trim());
      if (result.success) {
        alert('发布成功！');
        inputValue = '';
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

<Card>
  <CardHeader>
    <CardTitle class="flex items-center gap-2">
      <Lightbulb class="h-5 w-5" />
      写下此刻的感悟
    </CardTitle>
  </CardHeader>
  <CardContent class="space-y-4">
    <Textarea
      bind:value={inputValue}
      placeholder="在这里记录你的真实想法、感悟或者内心的声音..."
      class="h-32"
      maxlength={500}
    />
    <div class="flex items-center justify-between">
      <p class="text-sm text-muted-foreground">
        {inputValue.length} 字符
      </p>
      <Button
        onclick={() => handlePublish(inputValue)}
        disabled={!inputValue.trim()}
        class="flex items-center gap-2"
      >
        <Send class="h-4 w-4" />
        发布
      </Button>
    </div>
  </CardContent>
</Card>
