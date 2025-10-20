import type { Message } from '$lib/types/common';
import type { ChatHistory } from '$lib/types/common';
import { State } from './shared.svelte';
import { aiRespond } from '$lib/api/chat';

const messageToHistory = (messages: Message[]): ChatHistory[] => {
  return messages
    .filter((msg) => msg.type === 'UserInput' || msg.type === 'Text')
    .map((msg) => {
      if (msg.type === 'UserInput') {
        return {
          role: 'user',
          content: msg.content
        };
      } else {
        return {
          role: 'assistant',
          content: msg.content
        };
      }
    });
};

export async function handleAiRespond() {
  State.streaming = true;
  const history = messageToHistory(State.messages);
  await aiRespond(
    history,
    (message) => {
      State.messages.push(message);
    },
    (error) => {
      State.messages.push({
        type: 'Text',
        content: error
      });
    }
  );
  State.messages.push({
    type: 'Hint',
    content: [
      {
        type: 'Resonance'
      },
      {
        type: 'Souler'
      },
      {
        type: 'Write'
      }
    ]
  });
  State.streaming = false;
}

export async function handleUserInput(userInput: string) {
  State.messages.push({
    type: 'UserInput',
    content: userInput
  });
  await handleAiRespond();
}
