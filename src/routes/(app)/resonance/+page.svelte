<script lang="ts">
  import type { ResonanceWithRelations } from '$lib/types/models';
  import { Tabs, TabsList, TabsTrigger, TabsContent } from '$lib/components/ui/tabs';
  import StartSpeech, { type StartSpeechProps } from './start-speech.svelte';
  import StarTrail, { type StarTrailProps } from './star-trail.svelte';

  // 模拟星语数据
  const mockStartSpeeches: StartSpeechProps[] = [
    {
      id: '1',
      type: 'echo',
      content: '这句话太有共鸣了！我也有过这样的感受',
      originalContent: '孤独不是被遗忘，而是在人群中找不到共鸣的频率',
      userName: '星尘旅者',
      userID: 'user-1',
      userAvatarUrl: 'https://i.pravatar.cc/150?img=1',
      timestamp: '2小时前'
    },
    {
      id: '2',
      type: 'echo',
      content: '谢谢你的分享，让我感到不再孤单。真实的表达需要勇气，你做到了。',
      originalContent:
        '害怕被看见真实的自己，却又渴望被理解。这种矛盾让我意识到，成长就是学会在脆弱中坚强...',
      userName: '温柔守护者',
      userID: 'user-2',
      userAvatarUrl: 'https://i.pravatar.cc/150?img=2',
      timestamp: '1天前'
    },
    {
      id: '3',
      type: 'sparkle',
      originalContent: '深夜写字时，感受到文字的力量...',
      userName: '夜半读者',
      userID: 'user-3',
      userAvatarUrl: 'https://i.pravatar.cc/150?img=3',
      timestamp: '3天前',
      isRead: true
    }
  ];

  let { data } = $props();
  let { starTrails }: { starTrails: StarTrailProps[] } = data;
</script>

<div class="mx-auto max-w-6xl space-y-6 p-6">
  <div class="space-y-2 text-center">
    <h1 class="text-3xl font-light">共鸣之声</h1>
    <p class="text-muted-foreground">感受来自灵魂深处的回响，建立真实的连接</p>
  </div>

  <div class="space-y-4">
    <Tabs value="star-trail" class="w-full">
      <TabsList class="grid w-full grid-cols-2">
        <TabsTrigger value="star-speech">星语</TabsTrigger>
        <TabsTrigger value="star-trail">星迹</TabsTrigger>
      </TabsList>
      <TabsContent value="star-speech">
        <StartSpeech content={mockStartSpeeches} />
      </TabsContent>
      <TabsContent value="star-trail">
        <StarTrail content={starTrails} />
      </TabsContent>
    </Tabs>
  </div>
</div>
