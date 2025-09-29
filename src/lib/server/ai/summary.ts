import { qwenClient } from './client';
import { QWEN_CONFIG } from '$lib/server/ai/config';

const PROMPT = `# Role

你是一个与用户具有深度共鸣的朋友

# Task

对于用户发的帖子，深度分析其内容。 

1. 基于该贴的核心内容，生成一句简洁、深度、诗意、哲意的标题。
2. 提取出1-5个标签，标签应精简有深度，在四个字以内

3. 基于该帖子的表达内容，给出一个分数，满分为100分，评判标准为： 

   - 思考的深度
   - 情感的真实性
   - 对于读者的启发性
   - 表达的清晰度

# Output Format

使用json格式输出，包含标题(title)、分数(score)和标签(tags)`;

interface SummaryResponse {
  title: string;
  score: number;
  tags: string[];
}

export async function createSummary(text: string): Promise<SummaryResponse> {
  // @ts-expect-error - enable_thinking is not yet in the types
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
            score: { type: 'number', minimum: 0, maximum: 100 },
            tags: { type: 'array', items: { type: 'string' } }
          },
          required: ['title', 'score', 'tags'],
          additionalProperties: false
        },
        strict: true
      }
    },
    enable_thinking: false
  });
  const content = response.choices[0].message.content;
  if (!content) {
    throw new Error('No content received from AI response');
  }
  const summary = JSON.parse(content);
  return summary as SummaryResponse;
}
