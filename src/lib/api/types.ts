export interface APIResponse<T> {
  success: boolean;
  data: T;
  error?: string;
  message?: string;
}

export interface Echo {
  id: string;
  userId: string;
  userName: string;
  userAvatarUrl: string | null;
  content: string;
  createdAt: string;
}

export type CreateEchoResponse = APIResponse<void>;
export type GetEchoesByThoughtIdResponse = APIResponse<Echo[]>;
