import { agent } from './graph';
import { describe, it } from 'vitest';

describe('agent', () => {
  it('should be defined', async () => {
    const response = await agent.stream(
      {
        messages: [{ role: 'user', content: '你好' }]
      },
      {
        streamMode: 'values',
        configurable: {
          userId: 'db36b3a4-ef10-4502-9d9f-5784e7afebe0',
          thread_id: '123'
        }
      }
    );
    for await (const chunk of response) {
      console.log(chunk);
    }
    const response2 = await agent.stream(
      {
        messages: [{ role: 'user', content: '世界是一个巨大的草台班子' }]
      },
      {
        streamMode: 'values',
        configurable: { userId: 'db36b3a4-ef10-4502-9d9f-5784e7afebe0', thread_id: '123' }
      }
    );
    for await (const chunk of response2) {
      console.log(chunk);
    }
  });
});
