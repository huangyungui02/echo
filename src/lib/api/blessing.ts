import type { APIResponse } from '$lib/types/api';

export async function createBlessing(thoughtId: string): Promise<APIResponse<null>> {
  const response = await fetch(`/api/blessing/${thoughtId}`, {
    method: 'POST'
  });
  return response.json();
}

export async function deleteBlessing(thoughtId: string): Promise<APIResponse<null>> {
  const response = await fetch(`/api/blessing/${thoughtId}`, {
    method: 'DELETE'
  });
  return response.json();
}
