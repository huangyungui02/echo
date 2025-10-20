<script lang="ts">
  import { Card, CardContent } from '$lib/components/ui/card';
  import { marked } from 'marked';

  let { content }: { content: string } = $props();
</script>

<div class="flex justify-start">
  <Card class="p-2">
    <CardContent class="overflow-auto p-2 font-echo leading-relaxed">
      {@html marked(content)}
    </CardContent>
  </Card>
</div>

<style>
  :global(hr) {
    margin-top: 8px;
    margin-bottom: 8px;
  }
</style>
