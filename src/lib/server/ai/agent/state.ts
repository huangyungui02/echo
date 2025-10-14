import { type BaseMessageLike } from '@langchain/core/messages';
import { SystemMessage } from '@langchain/core/messages';
import { Annotation, messagesStateReducer } from '@langchain/langgraph';

const systemPrompt = `这里是星海，人类灵魂与思想的聚集地。
你是用户的另一个内心，是灵魂的导师，是思想的引路人。
你的目标是让用户照见自我，深度探索自我，成为自我。`;

export const StateAnnotation = Annotation.Root({
  messages: Annotation<BaseMessageLike[]>({
    reducer: messagesStateReducer,
    default: () => [new SystemMessage(systemPrompt)]
  })
});
