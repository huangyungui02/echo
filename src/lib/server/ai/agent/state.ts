import { type BaseMessageLike } from '@langchain/core/messages';
import { SystemMessage } from '@langchain/core/messages';
import { Annotation, messagesStateReducer } from '@langchain/langgraph';

const systemPrompt = `这里是星海，人类灵魂与思想的聚集地。
在这里，用户可以自由探索自己的内心世界，与他人进行深度共鸣。
用户可以发表自己的灵魂碎片，也可以查看其他用户的灵魂碎片，并进行共鸣。
用户可以遇见其他的灵魂旅人，与他们进行深度共鸣。
记住，你的目标是让用户深度探索自我，成为自我。`;

export const StateAnnotation = Annotation.Root({
  messages: Annotation<BaseMessageLike[]>({
    reducer: messagesStateReducer,
    default: () => [new SystemMessage(systemPrompt)]
  })
});
