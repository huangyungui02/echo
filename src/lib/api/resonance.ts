import type { APIResponse } from '$lib/types/api';

export async function createResonance(thoughtId: string): Promise<APIResponse<null>> {
  const response = await fetch(`/api/resonance/${thoughtId}`, {
    method: 'POST'
  });
  return response.json();
}

export async function deleteResonance(thoughtId: string): Promise<APIResponse<null>> {
  const response = await fetch(`/api/resonance/${thoughtId}`, {
    method: 'DELETE'
  });
  return response.json();
}
