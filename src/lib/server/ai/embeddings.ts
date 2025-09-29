import { qwenClient } from './client';
import { QWEN_CONFIG } from '$lib/server/ai/config';

export async function createEmbedding(text: string) {
  const response = await qwenClient.embeddings.create({
    model: QWEN_CONFIG.embeddingModel,
    input: text,
    dimensions: QWEN_CONFIG.embeddingDimensions,
    encoding_format: 'float'
  });
  const embedding = response.data[0].embedding;
  return embedding;
}
