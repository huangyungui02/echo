import { qwenClient } from './client';
import { QWEN_CONFIG } from './config';

export async function createPortrait(text: string) {
  const response = await qwenClient.chat.completions.create({
    model: QWEN_CONFIG.chatModel,
    messages: [{ role: 'user', content: text }]
  });
}
