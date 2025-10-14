export type Echo = {
  id: string;
  userId: string;
  userName: string;
  userAvatarUrl: string | null;
  content: string;
  createdAt: string;
};

export type Resonance = {
  id: string;
  title: string;
  tags: string[];
  content: string;
  author: string;
  authorId: string;
  authorAvatarUrl: string | null;
  resonanceScore: number;
  updatedAt: Date;
  isResonated: boolean;
};

type MessageType = 'UserInput' | 'Text' | 'Resonance';

type MessageContent = {
  UserInput: string;
  Text: string;
  Resonance: Resonance[];
};

export type Message = {
  [K in MessageType]: {
    type: K;
    content: MessageContent[K];
  };
}[MessageType];

export type ChatHistory = {
  role: 'user' | 'assistant';
  content: string;
};
