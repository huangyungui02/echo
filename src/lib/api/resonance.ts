export async function createResonance(thoughtId: string) {
  const response = await fetch(`/api/resonance/${thoughtId}`, {
    method: 'POST'
  });
  return response.json();
}

export async function deleteResonance(thoughtId: string) {
  const response = await fetch(`/api/resonance/${thoughtId}`, {
    method: 'DELETE'
  });
  return response.json();
}
