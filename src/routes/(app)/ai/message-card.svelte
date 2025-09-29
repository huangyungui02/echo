<script lang="ts">
  import { Card, CardContent } from '$lib/components/ui/card';

  export interface Message {
    id: string;
    text: string;
    role: 'user' | 'assistant' | 'system';
    timestamp: Date;
  }

  let { message }: { message: Message } = $props();
</script>

<div class="flex {message.role === 'user' ? 'justify-end' : 'justify-start'}">
  <Card class="max-w-[80%] {message.role === 'user' && 'bg-primary text-primary-foreground'}">
    <CardContent>
      <p class="whitespace-pre-wrap">{message.text}</p>
    </CardContent>
  </Card>
</div>
