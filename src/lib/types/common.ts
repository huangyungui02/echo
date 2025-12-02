export type UserState = {
  id: string;
  name: string;
  avatarUrl: string;
};

export type Echo = {
  id: string;
  userId: string;
  userName: string;
  userAvatarUrl: string;
  content: string;
  updatedAt: string;
};

export type Souler = {
  id: string;
  name: string;
  avatarUrl: string;
  soulPortrait: string | null;
  soulIdentity: string | null;
  soulValue: number;
};

type BaseThought = {
  id: string;
  content: string;
  title: string | null;
  tags: string[] | null;
  updatedAt: string;
};

export type ThoughtOfSouler = BaseThought & {
  echoLevel: number;
};

export type ThoughtOfUser = BaseThought & {
  blessingCount: number;
  resonanceCount: number;
  echoCount: number;
};

export type ThoughtOfResonance = BaseThought & {
  userId: string;
  userName: string;
  userAvatarUrl: string;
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
  Resonance: ThoughtOfSouler[];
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

export type Conversation = {
  id: string;
  soulerId: string;
  soulerName: string;
  soulerAvatarUrl: string;
  unreadCount: number;
  message: string;
  updatedAt: string;
};

export type ConversationMessage = {
  id: string;
  senderId: string;
  text: string;
  metadata?: Record<string, unknown>;
  createdAt: string;
};

export type SubscriptionMessage = {
  id: string;
  senderId: string;
  receiverId: string;
  conversationId: string;
  text: string;
  metadata?: Record<string, unknown>;
  createdAt: string;
};
