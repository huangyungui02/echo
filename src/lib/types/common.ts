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

export type Souler = {
  id: string;
  name: string;
  avatarUrl: string | null;
  soulPortrait: string;
  soulIdentity: string;
};

export type HintType = 'Resonance' | 'Souler' | 'Text' | 'Write';

export type Hint = {
  type: HintType;
  text?: string;
};

type MessageType = 'UserInput' | 'Text' | 'Resonance' | 'Souler' | 'Hint';

type MessageContent = {
  UserInput: string;
  Text: string;
  Resonance: Resonance[];
  Souler: Souler[];
  Hint: Hint[];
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
