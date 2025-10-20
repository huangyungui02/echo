import { StateGraph } from '@langchain/langgraph';
import { ToolNode } from '@langchain/langgraph/prebuilt';

import type { AIMessage } from '@langchain/core/messages';

import { llm } from './llm';
import { findResonateThoughts, findResonateUsers } from './tools';
import { type LangGraphRunnableConfig } from '@langchain/langgraph';
import { StateAnnotation } from './state';

const tools = [findResonateThoughts, findResonateUsers];

const toolNode = new ToolNode(tools);

const model = llm.bindTools(tools);

function shouldContinue({ messages }: typeof StateAnnotation.State) {
  const lastMessage = messages[messages.length - 1] as AIMessage;
  if (lastMessage.tool_calls?.length) {
    return 'tools';
  }
  return '__end__';
}

async function callModel(state: typeof StateAnnotation.State, config: LangGraphRunnableConfig) {
  const response = await model.invoke(state.messages);
  if (response.content) {
    config.writer?.({
      type: 'Text',
      content: response.content as string
    });
  }
  console.log(response);
  return { messages: [response] };
}

const workflow = new StateGraph(StateAnnotation)
  .addNode('model', callModel)
  .addNode('tools', toolNode)
  .addEdge('__start__', 'model')
  .addConditionalEdges('model', shouldContinue)
  .addEdge('tools', 'model');

export const agent = workflow.compile();
