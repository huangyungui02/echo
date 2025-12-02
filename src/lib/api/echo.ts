import type { APIResponse } from '$lib/types/api';
import type { Echo } from '$lib/types/common';

export async function createEcho(
  thoughtId: string,
  content: string
): Promise<APIResponse<{ id: string }>> {
  const response = await fetch(`/api/echo/${thoughtId}`, {
    method: 'POST',
    body: JSON.stringify({ content })
  });
  return response.json();
}

export async function getEchoesByThoughtId(thoughtId: string): Promise<APIResponse<Echo[]>> {
  const response = await fetch(`/api/echo/${thoughtId}`, {
    method: 'GET'
  });
  return response.json();
}

export async function deleteEcho(thoughtId: string): Promise<APIResponse<null>> {
  const response = await fetch(`/api/echo/${thoughtId}`, {
    method: 'DELETE'
  });
  return response.json();
}
