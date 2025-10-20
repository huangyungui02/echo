import type { Message } from '$lib/types/common';

export const userState: { id: string; name: string; avatarUrl: string | null } = $state({
  id: '',
  name: '',
  avatarUrl: null
});

export const inspirationState: { inputValue: string } = $state({
  inputValue: ''
});

export const starSeaState: {
  messages: Message[];
  streaming: boolean;
  inputValue: string;
} = $state({
  messages: [],
  streaming: false,
  inputValue: ''
});
