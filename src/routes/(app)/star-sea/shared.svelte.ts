import type { Message } from '$lib/types/common';

export const State: {
  messages: Message[];
  streaming: boolean;
  inputValue: string;
} = $state({
  messages: [],
  streaming: false,
  inputValue: ''
});
