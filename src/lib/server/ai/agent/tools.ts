import { tool } from '@langchain/core/tools';
import { z } from 'zod';
import { matchThoughts } from '$lib/server/db/thoughts';
import { matchPortraitService } from '$lib/server/services/portrait';
import { type LangGraphRunnableConfig } from '@langchain/langgraph';

export const findResonateThoughts = tool(
  async (query: string, config: LangGraphRunnableConfig) => {
    console.log('findResonateThoughts:', query);
    const userId = config.configurable?.userId;
    const thoughts = await matchThoughts({ query, userId });
    config.writer?.({
      type: 'Resonance',
      content: thoughts
    });
    return JSON.stringify(thoughts);
  },
  {
    name: 'find resonate thoughts',
    description: '寻找其他用户的灵魂碎片',
    schema: z.string().describe('内容描述'),
    responseFormat: 'json'
  }
);

export const findResonateUsers = tool(
  async (query: string, config: LangGraphRunnableConfig) => {
    console.log('findResonateUsers:', query);
    const userId = config.configurable?.userId;
    const users = await matchPortraitService(userId, query);
    config.writer?.({
      type: 'Souler',
      content: users
    });
    return JSON.stringify(users);
  },
  {
    name: 'find resonate users',
    description: '寻找其他用户',
    schema: z.string().describe('灵魂画像描述'),
    responseFormat: 'json'
  }
);
