import type { Echo } from './common';

export interface APIResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export type CreateEchoResponse = APIResponse<void>;
export type GetEchoesByThoughtIdResponse = APIResponse<Echo[]>;
