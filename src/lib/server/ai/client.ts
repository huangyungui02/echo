import OpenAI from "openai";

import { QWEN_CONFIG } from "$lib/server/ai/config";

export const qwenClient = new OpenAI({
    apiKey: QWEN_CONFIG.apiKey,
    baseURL: QWEN_CONFIG.baseURL,
});
