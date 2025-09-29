export async function createResonance(thoughtId: string) {
  const response = await fetch(`/api/resonance/${thoughtId}`, {
    method: 'POST',
    body: JSON.stringify({})
  });
  return response.json();
}

export async function deleteResonance(thoughtId: string) {
  const response = await fetch(`/api/resonance/${thoughtId}`, {
    method: 'DELETE',
    body: JSON.stringify({})
  });
  return response.json();
}
