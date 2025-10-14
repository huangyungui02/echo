import type { CreateEchoResponse, GetEchoesByThoughtIdResponse } from '$lib/types/api';

export async function createEcho(thoughtId: string, content: string): Promise<CreateEchoResponse> {
  const response = await fetch(`/api/echo/${thoughtId}`, {
    method: 'POST',
    body: JSON.stringify({ content })
  });
  return response.json();
}

export async function getEchoesByThoughtId(
  thoughtId: string
): Promise<GetEchoesByThoughtIdResponse> {
  const response = await fetch(`/api/echo/${thoughtId}`, {
    method: 'GET'
  });
  console.log('response:', response);
  return response.json();
}
