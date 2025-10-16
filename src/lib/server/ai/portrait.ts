import { qwenClient } from './client';
import { QWEN_CONFIG } from '$lib/server/ai/config';
import { z } from 'zod';

const systemPrompt = `
# Role

你是一个深度心理分析师

# Task

根据用户最近的表达，给出一份灵魂画像，不超过300个字。
基于灵魂画像，生成一个灵魂身份，由一个形容词+名词组成。身份不超过20个字。

# Output Format

使用json格式输出，包含portrait(灵魂画像)和identity(灵魂身份)
`;

interface PortraitResponse {
  portrait: string;
  identity: string;
}

export async function createSoulPortrait(userPrompt: string): Promise<PortraitResponse> {
  const PortraitSchema = z
    .object({
      portrait: z.string().min(1).max(300),
      identity: z.string().min(1).max(20)
    })
    .strict();

  const response = await qwenClient.chat.completions.create({
    model: QWEN_CONFIG.chatModel,
    messages: [
      { role: 'system', content: systemPrompt },
      { role: 'user', content: userPrompt }
    ],
    stream: false,
    temperature: 0.1,
    response_format: {
      type: 'json_schema',
      json_schema: {
        name: 'schema',
        schema: {
          type: 'object',
          properties: {
            portrait: { type: 'string', maxLength: 300 },
            identity: { type: 'string', maxLength: 20 }
          },
          required: ['portrait', 'identity'],
          additionalProperties: false
        },
        strict: true
      }
    }
  });
  const content = response.choices[0].message.content;
  if (!content) {
    throw new Error('No content received from AI response');
  }
  const parsed = JSON.parse(content);
  const result = PortraitSchema.safeParse(parsed);
  if (!result.success) {
    throw new Error(`Portrait schema validation failed: ${result.error.message}`);
  }
  return result.data as PortraitResponse;
}
