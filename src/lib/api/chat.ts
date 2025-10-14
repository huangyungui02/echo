import type { Message, ChatHistory } from '$lib/types/common';

export async function aiRespond(
  history: ChatHistory[],
  onMessage: (message: Message) => void,
  onError?: (error: string) => void
): Promise<void> {
  try {
    const stream = await fetch('/api/chat', {
      method: 'POST',
      body: JSON.stringify({ data: history })
    });

    if (!stream.ok) {
      throw new Error(`HTTP error! status: ${stream.status}`);
    }

    if (!stream.body) {
      throw new Error('Response body is null');
    }

    const reader = stream.body.getReader();
    const decoder = new TextDecoder();

    try {
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        const chunk = decoder.decode(value, { stream: true });
        const msg: Message = JSON.parse(chunk);
        onMessage(msg);
      }
    } finally {
      reader.releaseLock();
    }
  } catch (error) {
    console.error('AI 回复错误:', error);
    const errorMessage = '抱歉，AI 回复出现了问题，请稍后重试。';
    if (onError) {
      onError(errorMessage);
    }
  }
}
