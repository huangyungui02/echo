import { qwenClient } from './client';
import { QWEN_CONFIG } from './config';
import type { ChatCompletionMessageParam } from 'openai/resources/chat/completions';
import { matchThoughts } from '../db/thoughts';

async function* chatWithAI(messages: ChatCompletionMessageParam[]) {
  const stream = await qwenClient.chat.completions.create({
    model: QWEN_CONFIG.chatModel,
    messages: messages,
    stream: true
  });
  for await (const chunk of stream) {
    const part = chunk.choices[0]?.delta?.content;
    if (part) {
      yield part;
    }
  }
}

export async function chatWithAgent(
  messages: ChatCompletionMessageParam[],
  userId: string
): Promise<ReadableStream<string>> {
  console.log('Sending messages to AI:', messages);
  return new ReadableStream<string>({
    async start(controller) {
      try {
        // 1. create a response
        const stream = chatWithAI(messages);
        let reply = '';
        for await (const part of stream) {
          controller.enqueue(part);
          reply += part;
        }
        // make a copy to avoid mutating the original
        messages = [...messages];
        messages.push({ role: 'assistant', content: reply });

        // 2. search other thoughts
        const query = messages
          .slice(-2)
          .map((m) => m.content)
          .join('\n');
        const searchResults = await matchThoughts({ query, userId });
        console.log('Search results:', searchResults);
        if (searchResults.length === 0) {
          controller.close();
          return;
        }
        controller.enqueue(`[Related Thoughts]: ${JSON.stringify(searchResults)}\n`);
        // 3. finalize the response
        const prompt = `以下是用户可能共鸣的想法，请基于这些信息，结合之前的对话内容，生成一个更完整、更有深度的回复：\n${searchResults
          .map((r) => r.content)
          .join('\n\n')}`;
        messages.push({ role: 'user', content: prompt });
        const finalStream = chatWithAI(messages);
        for await (const part of finalStream) {
          controller.enqueue(part);
        }
        controller.close();
      } catch (error) {
        console.error('Error in chat:', error);
        controller.error(error);
      }
    }
  });
}
