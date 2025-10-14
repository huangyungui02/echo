import { ChatOpenAI } from '@langchain/openai';
import { QWEN_CONFIG } from '../config';

export const llm = new ChatOpenAI({
  model: QWEN_CONFIG.chatModel,
  apiKey: QWEN_CONFIG.apiKey,
  configuration: {
    baseURL: QWEN_CONFIG.baseURL
  }
});
