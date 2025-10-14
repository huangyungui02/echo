import { DASHSCOPE_API_KEY } from '$env/static/private';

export const QWEN_CONFIG = {
  apiKey: DASHSCOPE_API_KEY,
  baseURL: 'https://dashscope.aliyuncs.com/compatible-mode/v1',
  chatModel: 'qwen3-next-80b-a3b-instruct',
  embeddingModel: 'text-embedding-v4',
  embeddingDimensions: 1024
};
