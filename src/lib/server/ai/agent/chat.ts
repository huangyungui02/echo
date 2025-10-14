import { agent } from './graph';
import type { BaseMessageLike } from '@langchain/core/messages';

export async function chat(
  messages: BaseMessageLike[],
  userId: string
): Promise<ReadableStream<string>> {
  const result = await agent.stream(
    { messages },
    { configurable: { userId }, streamMode: 'custom' }
  );
  return new ReadableStream<string>({
    async start(controller) {
      for await (const chunk of result) {
        const data = JSON.stringify(chunk);
        controller.enqueue(data);
      }
      controller.close();
    }
  });
}
