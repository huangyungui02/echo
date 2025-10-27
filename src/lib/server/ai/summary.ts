import { qwenClient } from './client';
import { QWEN_CONFIG } from '$lib/server/ai/config';

const PROMPT = `# Role

你是一个与用户具有深度共鸣的朋友

# Task

对于用户发布的灵魂碎片。 

1. 基于内容的质量，给出一个分数，满分为100分。
2. 生成一个的标题。
3. 提取出1-5个标签或关键词。

# Output Format

使用json格式输出，包含分数(score)、标题(title)、和标签(tags)`;

interface SummaryResponse {
  title: string;
  score: number;
  tags: string[];
}

export async function createSummary(text: string): Promise<SummaryResponse> {
  const response = await qwenClient.chat.completions.create({
    model: QWEN_CONFIG.chatModel,
    messages: [
      { role: 'system', content: PROMPT },
      { role: 'user', content: text }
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
            title: { type: 'string' },
            score: { type: 'integer', minimum: 0, maximum: 100 },
            tags: { type: 'array', items: { type: 'string' } }
          },
          required: ['title', 'score', 'tags'],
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
  const summary = JSON.parse(content);
  return summary as SummaryResponse;
}
