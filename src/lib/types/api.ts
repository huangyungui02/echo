export type SuccessResponse<T> = { data: T };
export type ErrorResponse = { error: { message: string; code: string } };
export type APIResponse<T> = SuccessResponse<T> | ErrorResponse;

export const isErrorResponse = (response: APIResponse<unknown>): response is ErrorResponse => {
  return 'error' in response;
};
