import { tool } from '@langchain/core/tools';
import { z } from 'zod';
import { matchThoughts } from '../../db/thoughts';
import { type LangGraphRunnableConfig } from '@langchain/langgraph';
import type { Resonance } from '$lib/types/common';

export const findResonateThoughts = tool(
  async (query: string, config: LangGraphRunnableConfig) => {
    console.log('findResonateThoughts:', query);
    const userId = config.configurable?.userId;
    const thoughts = await matchThoughts({ query, userId });
    config.writer?.({
      type: 'Resonance',
      content: thoughts.map(
        (thought): Resonance => ({
          id: thought.thoughtId,
          title: thought.title || '',
          tags: thought.tags || [],
          content: thought.content,
          author: thought.userName,
          authorId: thought.userId,
          authorAvatarUrl: thought.userAvatarUrl || null,
          resonanceScore: Math.round(thought.similarity * 100),
          updatedAt: thought.updatedAt,
          isResonated: thought.isResonated
        })
      )
    });
    return JSON.stringify(thoughts);
  },
  {
    name: 'find resonate thoughts',
    description: '寻找与用户有共鸣的灵魂',
    schema: z.string().describe('你要搜索的内容'),
    responseFormat: 'json'
  }
);
