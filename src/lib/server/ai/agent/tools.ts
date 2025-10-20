import { tool } from '@langchain/core/tools';
import { z } from 'zod';
import { matchThoughts } from '$lib/server/db/thoughts';
import { matchPortraitService } from '$lib/server/services/portrait';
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
    // 转换数据格式以符合Souler类型
    const soulerData = users.map((user) => ({
      id: user.id,
      name: user.name,
      avatarUrl: user.avatarUrl,
      soulPortrait: user.soulPortrait,
      soulIdentity: user.soulIdentity
    }));
    config.writer?.({
      type: 'Souler',
      content: soulerData
    });
    return JSON.stringify(soulerData);
  },
  {
    name: 'find resonate users',
    description: '寻找其他用户',
    schema: z.string().describe('灵魂画像描述'),
    responseFormat: 'json'
  }
);
