<script lang="ts">
  import { createBlessing, deleteBlessing } from '$lib/api/blessing';
  import { createResonance, deleteResonance } from '$lib/api/resonance';
  import { isErrorResponse } from '$lib/types/api';
  import { toast } from 'svelte-sonner';
  import { Button } from '$lib/components/ui/button';
  import { Flower, Sparkles } from '@lucide/svelte';

  let { thoughtId, echoLevel = $bindable() }: { thoughtId: string; echoLevel: number } = $props();

  async function handleBlessClick() {
    if (echoLevel >= 1) {
      const response = await deleteBlessing(thoughtId);
      if (isErrorResponse(response)) {
        console.error('Failed to delete blessing', response.error);
        toast.error('请求失败，请稍后重试。');
      } else {
        echoLevel = 0;
      }
    } else {
      const response = await createBlessing(thoughtId);
      if (isErrorResponse(response)) {
        console.error('Failed to create blessing', response.error);
        toast.error('请求失败，请稍后重试。');
      } else {
        echoLevel = 1;
      }
    }
  }

  async function handleResonateClick() {
    if (echoLevel >= 2) {
      const response = await deleteResonance(thoughtId);
      if (isErrorResponse(response)) {
        console.error('Failed to delete resonance', response.error);
        toast.error('请求失败，请稍后重试。');
      } else {
        echoLevel = 1;
      }
    } else {
      const response = await createResonance(thoughtId);
      if (isErrorResponse(response)) {
        console.error('Failed to create resonance', response.error);
        toast.error('请求失败，请稍后重试。');
      } else {
        echoLevel = 2;
      }
    }
  }
</script>

{#snippet blessButton()}
  <Button variant="outline" onclick={handleBlessClick} class="group">
    <Flower class="group-hover:stroke-fuchsia-400 {echoLevel >= 1 && 'stroke-fuchsia-400'}" />
    <span class="hidden animate-in text-fuchsia-400 duration-500 fade-in group-hover:block"
      >{echoLevel >= 1 ? '取消祝福' : '祝福'}</span
    >
  </Button>
{/snippet}

{#snippet resonateButton()}
  <Button variant="outline" onclick={handleResonateClick} class="group">
    <Sparkles class="group-hover:stroke-purple-400 {echoLevel >= 2 && 'stroke-purple-400'}" />
    <span class="hidden animate-in text-purple-400 duration-500 fade-in group-hover:block"
      >{echoLevel >= 2 ? '取消共鸣' : '共鸣'}</span
    >
  </Button>
{/snippet}

<div class="flex items-center gap-2">
  {@render blessButton()}
  {#if echoLevel > 0}
    {@render resonateButton()}
  {/if}
</div>
