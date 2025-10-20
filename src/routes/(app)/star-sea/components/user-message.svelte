<script lang="ts">
  import { Card, CardContent } from '$lib/components/ui/card';

  let { content }: { content: string } = $props();
</script>

<div class="flex justify-end">
  <Card class="max-w-[80%] bg-primary p-2 text-primary-foreground">
    <CardContent class="overflow-auto p-2 font-echo leading-relaxed">
      {content}
    </CardContent>
  </Card>
</div>
